import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { blur, distance, duration, ease, motionSelector } from './tokens';

const revealNames = [
  'section-heading',
  'project',
  'project-row',
  'experience-item',
  'skill-item',
  'credential-item',
  'contact-item',
];

export function setupReveals(seen: Set<number>) {
  const context = gsap.context(() => {});
  const events = new AbortController();
  const pending = new Map<HTMLElement, gsap.core.Tween>();
  const cleanup = () => {
    events.abort();
    context.revert();
    pending.clear();
  };

  try {
    context.add(() => {
      const targets = document.querySelectorAll<HTMLElement>(
        revealNames.map(motionSelector).join(','),
      );

      targets.forEach((trigger, index) => {
        if (seen.has(index)) return;
        const rect = trigger.getBoundingClientRect();
        // Already passed or on screen when motion starts (direct load,
        // anchor arrival, scroll restoration): leave it settled instead of
        // hiding content the visitor may already be looking at.
        if (rect.bottom <= 0 || rect.top < innerHeight || trigger.matches(':focus-within')) {
          seen.add(index);
          return;
        }

        // Below the viewport and never shown: keep it unrendered
        // (autoAlpha also removes it from tab order) until it approaches.
        gsap.set(trigger, {
          autoAlpha: 0,
          y: distance.reveal,
          filter: `blur(${blur.reveal}px)`,
          willChange: 'opacity, transform, filter',
        });

        const tween = gsap.to(trigger, {
          autoAlpha: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: duration.reveal,
          ease: ease.pageEnter,
          paused: true,
          onStart: () => { seen.add(index); },
          onComplete: () => {
            pending.delete(trigger);
            gsap.set(trigger, { clearProps: 'opacity,visibility,transform,filter,willChange' });
          },
        });
        pending.set(trigger, tween);

        ScrollTrigger.create({
          trigger,
          animation: tween,
          once: true,
          start: 'clamp(top 88%)',
          toggleActions: 'play none none none',
          onLeave: () => { tween.progress(1); },
        });
      });

      // Settle the reveal if Tab scrolls directly into a card or row.
      document.addEventListener('focusin', (event) => {
        if (!(event.target instanceof Element)) return;
        for (const [target, tween] of pending) {
          if (!target.contains(event.target)) continue;
          tween.progress(1).pause();
          tween.scrollTrigger?.kill(false, true);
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
