import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { duration, ease, motionSelector, revealFraction } from './tokens';

const revealDepth = (height: number) => Math.ceil(Math.min(height, innerHeight) * revealFraction);

export function setupReveals(seen: Set<number>) {
  const context = gsap.context(() => {});
  const events = new AbortController();
  const pending = new Map<HTMLElement, gsap.core.Timeline>();
  const cleanup = () => {
    events.abort();
    context.revert();
    pending.clear();
  };

  try {
    context.add(() => {
      const targets = document.querySelectorAll<HTMLElement>([
        'section-heading', 'project', 'experience-item', 'credential-item',
      ].map(motionSelector).join(','));

      targets.forEach((trigger, index) => {
        if (seen.has(index)) return;
        if (trigger.getBoundingClientRect().top < innerHeight || trigger.matches(':focus-within')) {
          seen.add(index);
          return;
        }

        const timeline = gsap.timeline({
          paused: true,
          onStart: () => { seen.add(index); },
          onComplete: () => { pending.delete(trigger); },
        });
        const target = trigger.querySelector(motionSelector('project-preview')) ?? trigger;
        timeline.fromTo(target, { opacity: 0.78 }, {
          opacity: 1, duration: duration.normal, ease: ease.default, clearProps: 'opacity',
        });

        pending.set(trigger, timeline);
        ScrollTrigger.create({
          trigger, animation: timeline, once: true,
          start: () => `clamp(top bottom-=${revealDepth(trigger.offsetHeight)}px)`,
          toggleActions: 'play none none none',
          onLeave: () => { timeline.progress(1); },
        });
      });

      // Settle the reveal if Tab scrolls directly into a card or row.
      document.addEventListener('focusin', (event) => {
        if (!(event.target instanceof Element)) return;
        for (const [target, timeline] of pending) {
          if (!target.contains(event.target)) continue;
          timeline.progress(1).pause();
          timeline.scrollTrigger?.kill(false, true);
          break;
        }
      }, { capture: true, signal: events.signal });
      ScrollTrigger.refresh();
      if (document.fonts.status === 'loading') {
        void document.fonts.ready.then(() => {
          if (!events.signal.aborted) ScrollTrigger.refresh();
        });
      }
    });
  } catch (error) {
    cleanup();
    throw error;
  }

  return cleanup;
}
