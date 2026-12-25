import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { at, distance, duration, ease, motionSelector, revealFraction, scale, stagger } from './tokens';

const inView = (element: HTMLElement) => {
  const { top, bottom } = element.getBoundingClientRect();
  return top < innerHeight && bottom > 0;
};

const revealDepth = (height: number) => Math.ceil(Math.min(height, innerHeight) * revealFraction);

function readyToReveal({ top, height }: DOMRect) {
  return top + revealDepth(height) <= innerHeight;
}

export function setupReveals(entrance: boolean, seen: WeakSet<HTMLElement>) {
  const context = gsap.context(() => {});
  const events = new AbortController();
  const pending = new Map<HTMLElement, gsap.core.Timeline>();
  let restoreIntro: (() => void) | undefined;
  const cleanup = () => {
    events.abort();
    restoreIntro?.();
    context.revert();
    pending.clear();
  };

  try {
    context.add(() => {
      const mobile = innerWidth < 768;
      const travel = (value: number) => mobile ? Math.min(value, distance.md) : innerWidth < 1024 ? value * 0.8 : value;
      const all = (name: string, scope: ParentNode = document) => [...scope.querySelectorAll<HTMLElement>(motionSelector(name))];
      const visible = (name: string, scope?: ParentNode) => all(name, scope).filter(inView);

      function fade(timeline: gsap.core.Timeline, targets: HTMLElement[], y: number, time: number, position = 0, gap = 0) {
        if (!targets.length) return;
        timeline.fromTo(targets, { opacity: 0, y: travel(y) }, {
          opacity: 1, y: 0, duration: time, stagger: gap, ease: ease.entrance,
          clearProps: 'opacity,transform',
        }, position);
      }

      function project(timeline: gsap.core.Timeline, card: HTMLElement, position = 0) {
        const [preview] = all('project-preview', card);
        const [image] = all('project-image', card);
        if (preview && image) {
          const radius = getComputedStyle(preview).borderTopLeftRadius;
          timeline.fromTo(preview, { clipPath: `inset(0% 0% 100% 0% round ${radius})` }, {
            clipPath: `inset(0% 0% 0% 0% round ${radius})`,
            duration: mobile ? duration.slow : duration.reveal, ease: ease.reveal, clearProps: 'clipPath',
          }, position);
          timeline.fromTo(image, { scale: mobile ? scale.mobilePreview : scale.previewInitial }, {
            scale: 1, duration: mobile ? duration.slow : position ? duration.initialProjectZoom : duration.projectZoom,
            ease: ease.entrance, clearProps: 'transform',
          }, position);
        }
        fade(timeline, all('project-title', card), distance.title, duration.metadata, position + at.projectTitle);
        fade(timeline, all('project-description', card), distance.md, duration.metadata, position + at.projectDescription);
      }

      function onScroll(trigger: HTMLElement, build: (timeline: gsap.core.Timeline) => void) {
        if (seen.has(trigger)) return;
        const bounds = trigger.getBoundingClientRect();
        if (readyToReveal(bounds) || (!entrance && bounds.top < innerHeight)) {
          seen.add(trigger);
          return;
        }
        const timeline = gsap.timeline({
          paused: true,
          onStart: () => { seen.add(trigger); },
          onComplete: () => { pending.delete(trigger); },
        });
        build(timeline);
        pending.set(trigger, timeline);
        ScrollTrigger.create({
          trigger, animation: timeline, once: true,
          start: () => `clamp(top bottom-=${revealDepth(trigger.offsetHeight)}px)`,
          toggleActions: 'play none none none',
          onLeave: () => { timeline.progress(1); },
        });
      }

      const headings = all('section-heading');
      const [selectedWork] = all('selected-work');
      const workCards = selectedWork ? all('project', selectedWork) : [];
      const [workHeading] = selectedWork ? all('section-heading', selectedWork) : [];

      if (entrance) {
        const timeline = gsap.timeline();
        fade(timeline, visible('detail-intro'), distance.md, duration.medium);
        const [avatar] = visible('avatar-entrance');
        if (avatar) {
          timeline.fromTo(avatar, { opacity: 0, scale: scale.avatarInitial, y: travel(distance.avatar) }, {
            opacity: 1, scale: 1, y: 0, duration: duration.magneticReturn, ease: ease.entrance,
            clearProps: 'opacity,transform',
          }, 0);
        }

        const [intro] = visible('intro');
        if (intro) {
          const width = intro.offsetWidth;
          // Keep the real, non-breaking inline link and heading exposed to assistive technology.
          const split = SplitText.create(intro, {
            type: 'lines', mask: 'lines', tag: 'span', linesClass: 'motion-intro-line', deepSlice: false, aria: 'none',
          });
          const observer = new ResizeObserver(() => {
            if (intro.offsetWidth !== width) restoreIntro?.();
          });
          restoreIntro = () => {
            restoreIntro = undefined;
            observer.disconnect();
            const focused = intro.contains(document.activeElement);
            split.revert();
            if (focused) intro.querySelector('a')?.focus({ preventScroll: true });
          };
          observer.observe(intro);
          timeline.fromTo(split.lines, { yPercent: 105, opacity: 0 }, {
            yPercent: 0, opacity: 1, duration: mobile ? duration.fade : duration.entrance,
            stagger: mobile ? stagger.mobile : stagger.slow, ease: ease.entrance,
            onComplete: () => restoreIntro?.(),
          }, at.intro);
        }

        const socials = visible('social-item');
        fade(timeline, socials, distance.md, duration.medium, at.social, mobile ? stagger.fast : stagger.normal);
        for (const item of socials) pending.set(item, timeline);
        if (workHeading && readyToReveal(workHeading.getBoundingClientRect())) {
          fade(timeline, [workHeading], distance.lg, duration.metadata, at.heading);
          seen.add(workHeading);
        }
        const firstRowTop = workCards[0]?.getBoundingClientRect().top;
        const firstRow = workCards.filter((card) => {
          const bounds = card.getBoundingClientRect();
          return bounds.top === firstRowTop && readyToReveal(bounds);
        });
        for (const card of firstRow) {
          project(timeline, card, at.project);
          seen.add(card);
          pending.set(card, timeline);
        }
        timeline.eventCallback('onComplete', () => {
          for (const item of socials) pending.delete(item);
          for (const card of firstRow) pending.delete(card);
        });
      }

      for (const heading of headings) {
        onScroll(heading, (timeline) => fade(timeline, [heading], distance.lg, duration.fade));
      }
      for (const card of workCards) {
        onScroll(card, (timeline) => project(timeline, card));
      }
      for (const row of [...all('experience-item'), ...all('credential-item')]) {
        onScroll(row, (timeline) => fade(timeline, [row], distance.lg, duration.fade));
      }
      for (const footer of all('footer')) {
        onScroll(footer, (timeline) => fade(timeline, [footer], distance.md, duration.magneticReturn));
      }

      // Settle before the browser paints focus, including when Tab scrolls into a masked card.
      document.addEventListener('focusin', (event) => {
        if (!(event.target instanceof Element)) return;
        if (event.target.closest(motionSelector('intro'))) restoreIntro?.();
        for (const [target, timeline] of pending) {
          if (!target.contains(event.target)) continue;
          timeline.progress(1).pause();
          timeline.scrollTrigger?.kill(false, true);
          break;
        }
      }, { capture: true, signal: events.signal });
      ScrollTrigger.refresh();
    });
  } catch (error) {
    cleanup();
    throw error;
  }

  return cleanup;
}
