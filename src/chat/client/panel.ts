import { gsap } from 'gsap';
import { distance, duration, ease, reducedMotion } from '../../scripts/motion/tokens';

export function mountPanel(panel: HTMLDialogElement, signal: AbortSignal, updatePage: () => void) {
  const root = document.documentElement;
  const desktop = matchMedia('(min-width: 1280px)');
  const mobile = matchMedia('(max-width: 639px)');
  const reduce = matchMedia(reducedMotion);
  let desired = false;
  let trigger: HTMLButtonElement | undefined;
  let animation: gsap.core.Timeline | undefined;
  let pointerOutside = false;
  let viewportFrame = 0;
  const width = () => panel.offsetWidth;
  const triggers = () => document.querySelectorAll<HTMLButtonElement>('[data-chat-open]');
  const updateTriggers = () => { for (const button of triggers()) button.setAttribute('aria-expanded', String(desired)); };
  const viewport = () => {
    cancelAnimationFrame(viewportFrame);
    if (!panel.open) return;
    viewportFrame = requestAnimationFrame(() => {
      const view = visualViewport;
      if (!desktop.matches && view && view.scale === 1) {
        panel.style.setProperty('--chat-viewport-top', `${view.offsetTop}px`);
        panel.style.setProperty('--chat-viewport-height', `${view.height}px`);
      } else {
        panel.style.removeProperty('--chat-viewport-top');
        panel.style.removeProperty('--chat-viewport-height');
      }
    });
  };
  const restore = () => (trigger?.isConnected ? trigger : triggers()[0])?.focus({ preventScroll: true });
  const clearContentMotion = () => { gsap.set(panel.querySelectorAll('.chat-header, .chat-empty-intro, .chat-footer, .chat-prompt'), { clearProps: 'opacity,transform' }); };

  function present() {
    const modal = !desktop.matches;
    const focus = document.activeElement;
    if (panel.open && panel.matches(':modal') !== modal) panel.close();
    panel.setAttribute('role', modal ? 'dialog' : 'region');
    panel.toggleAttribute('aria-modal', modal);
    if (modal) panel.setAttribute('aria-modal', 'true');
    root.toggleAttribute('data-chat-modal', modal);
    if (!panel.open) {
      if (modal) panel.showModal();
      else panel.show();
      if (focus instanceof HTMLElement && panel.contains(focus)) focus.focus({ preventScroll: true });
    }
    viewport();
  }

  function clear() {
    gsap.set(panel, { clearProps: 'transform' });
    root.style.removeProperty('--chat-push');
    root.removeAttribute('data-chat-modal');
    panel.style.removeProperty('--chat-viewport-top');
    panel.style.removeProperty('--chat-viewport-height');
  }

  function close(animate = true, refocus = true) {
    if (!panel.open) return;
    if (!desired && animate) return;
    desired = false;
    updateTriggers();
    animation?.kill();
    const finish = () => {
      panel.close();
      clearContentMotion();
      clear();
      if (refocus) restore();
    };
    if (!animate || reduce.matches) return finish();
    animation = gsap.timeline({ defaults: { duration: duration.normal, ease: ease.reveal }, onComplete: finish })
      .to(panel, mobile.matches ? { yPercent: 100 } : { xPercent: 100 }, 0);
    if (desktop.matches) animation.to(root, { '--chat-push': '0px' }, 0);
  }

  function toggle(invoker: HTMLButtonElement) {
    if (desired) return close();
    trigger = invoker;
    desired = true;
    animation?.kill();
    const first = !panel.open;
    present();
    updateTriggers();
    if (reduce.matches) {
      snap();
      return;
    }
    if (first) gsap.set(panel, mobile.matches ? { yPercent: 100 } : { xPercent: 100 });
    else clearContentMotion();
    animation = gsap.timeline({
      defaults: { duration: duration.medium, ease: ease.reveal },
      onComplete: () => {
        gsap.set(panel, { clearProps: 'transform' });
        if (desktop.matches) root.style.setProperty('--chat-push', `${width()}px`);
      },
    }).to(panel, { xPercent: 0, yPercent: 0 }, 0);
    if (desktop.matches) animation.to(root, { '--chat-push': `${width()}px` }, 0);
    if (first) {
      animation.fromTo(panel.querySelectorAll('.chat-header, .chat-empty-intro, .chat-footer'),
        { y: distance.md, opacity: 0 }, { y: 0, opacity: 1, clearProps: 'opacity,transform', duration: duration.normal, stagger: 0.04 }, 0.1);
      animation.fromTo(panel.querySelectorAll('.chat-prompt'), { y: distance.md, opacity: 0 },
        { y: 0, opacity: 1, clearProps: 'opacity,transform', duration: duration.normal, stagger: 0.04 }, 0.15);
    }
  }

  function snap() {
    animation?.kill();
    clearContentMotion();
    if (!desired) return close(false);
    present();
    gsap.set(panel, { clearProps: 'transform' });
    if (desktop.matches) root.style.setProperty('--chat-push', `${width()}px`);
    else root.style.removeProperty('--chat-push');
    updateTriggers();
  }

  panel.querySelector('[data-chat-close]')?.addEventListener('click', () => close(), { signal });
  panel.addEventListener('cancel', (event) => { event.preventDefault(); close(); }, { signal });
  panel.addEventListener('pointerdown', (event) => { pointerOutside = event.target === panel; }, { signal });
  panel.addEventListener('click', (event) => {
    if (pointerOutside && event.target === panel && panel.matches(':modal')) close();
    pointerOutside = false;
    const link = event.target instanceof Element && event.target.closest('a');
    if (!desktop.matches && link instanceof HTMLAnchorElement && link.origin === location.origin && !link.target && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      close(false, false);
    }
  }, { signal });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && desired && desktop.matches && !document.querySelector('dialog:modal') && !event.defaultPrevented) {
      event.preventDefault();
      close();
    }
  }, { signal });
  document.addEventListener('astro:after-swap', () => { updatePage(); snap(); }, { signal });
  for (const query of [desktop, mobile, reduce]) query.addEventListener('change', snap, { signal });
  window.addEventListener('resize', () => {
    if (desired && desktop.matches && !animation?.isActive()) root.style.setProperty('--chat-push', `${width()}px`);
    viewport();
  }, { signal });
  visualViewport?.addEventListener('resize', viewport, { signal });
  visualViewport?.addEventListener('scroll', viewport, { signal });
  signal.addEventListener('abort', () => { animation?.kill(); cancelAnimationFrame(viewportFrame); clear(); }, { once: true });
  return toggle;
}
