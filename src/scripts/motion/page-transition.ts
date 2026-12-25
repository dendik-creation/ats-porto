import type { TransitionBeforePreparationEvent, TransitionBeforeSwapEvent } from 'astro:transitions/client';
import { gsap } from 'gsap';
import { curtain, desktopViewport, distance, duration, ease, reducedMotion } from './tokens';

interface Cycle {
  phase: 'covering' | 'covered' | 'revealing';
  direction: typeof curtain.desktop | typeof curtain.compact;
  animation?: gsap.core.Timeline;
  navigation?: AbortSignal;
  cover?: Promise<void>;
  resolveCover?: () => void;
  timeout?: number;
}

export function startPageTransition() {
  const element = document.querySelector<HTMLElement>('[data-page-transition]');
  if (!element) return;
  const overlay = element;

  const root = document.documentElement;
  const desktop = matchMedia(desktopViewport);
  const reduced = matchMedia(reducedMotion);
  let active: Cycle | undefined;
  let swapping: Cycle | undefined;

  function reset(cycle = active) {
    if (!cycle || active !== cycle) return;
    active = undefined;
    clearTimeout(cycle.timeout);
    try {
      cycle.animation?.revert();
    } finally {
      overlay.removeAttribute('style');
      cycle.resolveCover?.();
    }
  }

  function begin(phase: 'covering' | 'revealing') {
    reset();
    const cycle: Cycle = { phase, direction: desktop.matches ? curtain.desktop : curtain.compact };
    active = cycle;
    cycle.timeout = window.setTimeout(() => reset(cycle), curtain.navigationTimeout);
    overlay.style.backgroundColor = getComputedStyle(overlay).backgroundColor;
    gsap.set(overlay, {
      ...(phase === 'covering' ? cycle.direction.start : curtain.covered),
      visibility: 'visible',
      willChange: 'transform',
    });
    return cycle;
  }

  function reveal(cycle: Cycle, initial = false) {
    cycle.phase = 'revealing';
    clearTimeout(cycle.timeout);
    cycle.timeout = window.setTimeout(() => reset(cycle), curtain.initialTimeout);
    const time = initial ? cycle.direction.initial : cycle.direction.reveal;
    overlay.style.willChange = 'transform';
    const timeline = gsap.timeline({ onComplete: () => reset(cycle) });
    cycle.animation = timeline;
    timeline.to(overlay, {
      ...cycle.direction.end,
      duration: time,
      ease: initial ? ease.initialReveal : ease.pageReveal,
      onComplete: () => {
        overlay.style.visibility = 'hidden';
        overlay.style.removeProperty('will-change');
      },
    }, 0);

    const intro = document.querySelector<HTMLElement>('[data-page-intro]');
    if (intro && !location.hash && scrollY === 0 && !intro.matches(':focus-within')) {
      timeline.fromTo(intro, { opacity: 0.82, y: distance.content }, {
        opacity: 1, y: 0, duration: duration.contentReveal, ease: ease.contentReveal,
      }, time - duration.contentOverlap);
    }
  }

  document.addEventListener('astro:before-preparation', (event) => {
    const preparation = event as TransitionBeforePreparationEvent;
    const { from, to, signal, loader } = preparation;
    if (reduced.matches || document.hidden || (from.pathname === to.pathname && from.search === to.search)) return;

    preparation.loader = async () => {
      // Astro awaits this loader; start the request before starting the cover.
      const loading = loader();
      let cycle: Cycle | undefined;
      try {
        cycle = active?.phase === 'revealing' ? undefined : active;
        if (!cycle) {
          document.querySelector<HTMLDialogElement>('[data-image-viewer][open]')?.close();
          cycle = begin('covering');
          const covering = cycle;
          cycle.cover = new Promise<void>((resolve) => { covering.resolveCover = resolve; });
          cycle.animation = gsap.timeline().to(overlay, {
            ...curtain.covered, duration: cycle.direction.cover, ease: ease.pageCover,
            onComplete: () => {
              covering.phase = 'covered';
              overlay.style.removeProperty('will-change');
              covering.resolveCover?.();
            },
          });
        }
        const current = cycle;
        current.navigation = signal;
        signal.addEventListener('abort', () => {
          // A superseding request can take over the same cover in this turn.
          queueMicrotask(() => { if (current.navigation === signal) reset(current); });
        }, { once: true });
        await loading;
        if (signal.aborted || current.navigation !== signal) return;
        if (preparation.defaultPrevented) {
          reset(current);
        } else {
          await current.cover;
        }
      } catch {
        if (!cycle?.navigation || cycle.navigation === signal) reset(cycle);
        await loading.catch(() => preparation.preventDefault());
      }
    };
  });

  document.addEventListener('astro:before-swap', (event) => {
    const { signal } = event as TransitionBeforeSwapEvent;
    swapping = active?.phase === 'covered' && active.navigation === signal ? active : undefined;
  });

  document.addEventListener('astro:after-swap', () => {
    const cycle = swapping;
    swapping = undefined;
    if (cycle && active === cycle) reveal(cycle);
  });

  function revealInitial() {
    if (document.hidden || !root.hasAttribute('data-curtain-pending')) return;
    try {
      if (!reduced.matches) reveal(begin('revealing'), true);
    } finally {
      root.dispatchEvent(new Event('curtain:ready'));
    }
  }

  reduced.addEventListener('change', () => { if (reduced.matches) reset(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) reset();
    else revealInitial();
  });
  window.addEventListener('pagehide', () => reset());
  revealInitial();
}
