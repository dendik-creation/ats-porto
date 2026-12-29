import type { TransitionBeforePreparationEvent } from 'astro:transitions/client';
import { gsap } from 'gsap';
import { blur, distance, duration, ease, reducedMotion } from './tokens';

// Only the page content moves. The chat entry (Ask Dion) and the chat panel
// stay put across navigations, so they are deliberately not targets.
function contentTargets() {
  return gsap.utils.toArray<HTMLElement>(
    'frost-banner[data-placement="hero"], main, .site-footer',
  );
}

function clearTargets(targets: HTMLElement[]) {
  gsap.killTweensOf(targets);
  gsap.set(targets, { clearProps: 'opacity,transform,filter,willChange' });
}

export function startPageTransition() {
  const root = document.documentElement;
  const reduced = matchMedia(reducedMotion);
  let enterTween: gsap.core.Tween | undefined;
  let exited = false;

  function enter(initial = false) {
    const targets = contentTargets();
    if (!targets.length) return;
    enterTween?.kill();
    enterTween = gsap.fromTo(
      targets,
      {
        opacity: 0,
        y: distance.pageEnter,
        filter: `blur(${blur.pageEnter}px)`,
        willChange: 'opacity, transform, filter',
      },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: initial ? duration.initialEnter : duration.pageEnter,
        ease: ease.pageEnter,
        stagger: initial ? duration.initialStagger : 0,
        overwrite: 'auto',
        onComplete: () => clearTargets(targets),
      },
    );
  }

  function revealInitial() {
    if (document.hidden || !root.hasAttribute('data-intro-pending')) return;
    try {
      if (!reduced.matches) enter(true);
    } finally {
      root.dispatchEvent(new Event('intro:ready'));
    }
  }

  document.addEventListener('astro:before-preparation', (event) => {
    const preparation = event as TransitionBeforePreparationEvent;
    const { from, to, signal, loader } = preparation;
    if (
      reduced.matches ||
      document.hidden ||
      (from.pathname === to.pathname && from.search === to.search)
    ) {
      return;
    }

    preparation.loader = async () => {
      // Fetch first while the current page stays readable. The short exit
      // only runs once the destination is ready, so a slow request never
      // leaves a blank content area behind.
      try {
        await loader();
      } catch {
        preparation.preventDefault();
        return;
      }
      if (signal.aborted || preparation.defaultPrevented) return;

      document.querySelector<HTMLDialogElement>('[data-image-viewer][open]')?.close();
      const targets = contentTargets();
      exited = true;
      await new Promise<void>((resolve) => {
        const finish = () => resolve();
        const watchdog = window.setTimeout(finish, 1000);
        signal.addEventListener(
          'abort',
          () => {
            window.clearTimeout(watchdog);
            clearTargets(targets);
            exited = false;
            finish();
          },
          { once: true },
        );
        gsap.to(targets, {
          opacity: 0,
          y: -distance.pageExit,
          filter: `blur(${blur.pageExit}px)`,
          duration: duration.pageExit,
          ease: ease.pageExit,
          overwrite: 'auto',
          onComplete: () => {
            window.clearTimeout(watchdog);
            finish();
          },
        });
      });
    };
  });

  document.addEventListener('astro:after-swap', () => {
    if (!exited) return;
    exited = false;
    if (!reduced.matches && !document.hidden) enter();
  });

  reduced.addEventListener('change', () => {
    if (!reduced.matches) return;
    enterTween?.kill();
    clearTargets(contentTargets());
    root.dispatchEvent(new Event('intro:ready'));
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) revealInitial();
  });
  revealInitial();
}
