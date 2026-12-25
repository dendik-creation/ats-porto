import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { setupInteractions } from './interactions';
import { setupReveals } from './reveals';

export function startMotion() {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const root = document.documentElement;
  const release = () => root.dispatchEvent(new Event('motion:ready'));
  const seen = new WeakSet<HTMLElement>();
  let media: ReturnType<typeof gsap.matchMedia> | undefined;

  function mount() {
    media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const cleanInteractions = setupInteractions();
      let cleanReveals: (() => void) | undefined;
      let active = true;
      void document.fonts.ready.then(() => {
        if (!active) return;
        try {
          const entrance = root.hasAttribute('data-motion-pending') && !location.hash && !scrollY
            && document.activeElement === document.body;
          cleanReveals = setupReveals(entrance, seen);
        } catch (error) {
          console.error('Portfolio reveals could not start:', error);
        } finally {
          release();
        }
      });
      return () => {
        active = false;
        cleanReveals?.();
        cleanInteractions();
        release();
      };
    });
  }

  window.addEventListener('pagehide', () => {
    media?.revert();
    media = undefined;
    release();
  });
  window.addEventListener('pageshow', (event) => { if (event.persisted && !media) mount(); });
  mount();
}
