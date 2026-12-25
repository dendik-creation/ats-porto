import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setupInteractions } from './interactions';
import { startPageTransition } from './page-transition';
import { setupReveals } from './reveals';

export function startMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const seenByPage = new Map<string, Set<number>>();
  let media: ReturnType<typeof gsap.matchMedia> | undefined;

  function unmount() {
    media?.revert();
    media = undefined;
  }

  function mount() {
    unmount();
    media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const cleanInteractions = setupInteractions();
      let cleanReveals: (() => void) | undefined;
      const path = location.pathname;
      const seen = seenByPage.get(path) ?? new Set<number>();
      seenByPage.set(path, seen);
      try {
        cleanReveals = setupReveals(seen);
      } catch (error) {
        console.error('Portfolio reveals could not start:', error);
      }
      return () => {
        cleanReveals?.();
        cleanInteractions();
      };
    });
  }

  document.addEventListener('astro:before-swap', unmount);
  document.addEventListener('astro:after-swap', mount);
  window.addEventListener('pagehide', unmount);
  window.addEventListener('pageshow', (event) => { if (event.persisted && !media) mount(); });
  startPageTransition();
  mount();
}
