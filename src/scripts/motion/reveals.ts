import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { at, distance, duration, ease, motionSelector, scale, stagger } from './tokens';

const inView = (element: HTMLElement) => {
  const { top, bottom } = element.getBoundingClientRect();
  return top < innerHeight && bottom > 0;
};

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

      function onScroll(trigger: HTMLElement, threshold: number, build: (timeline: gsap.core.Timeline) => void) {
        if (seen.has(trigger)) return;
        if (trigger.getBoundingClientRect().top < innerHeight) {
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
          trigger, animation: timeline, start: `clamp(top ${threshold}%)`, once: true,
          toggleActions: 'play none none none',
        });
      }

      const headings = all('section-heading');
      const [selectedWork] = all('selected-work');
      const workCards = selectedWork ? all('project', selectedWork) : [];
      const [workHeading] = selectedWork ? all('section-heading', selectedWork) : [];

      if (entrance) {
        const timeline = gsap.timeline();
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
        if (workHeading && inView(workHeading)) {
          fade(timeline, [workHeading], distance.lg, duration.metadata, at.heading);
          seen.add(workHeading);
        }
        const first = workCards[0] && inView(workCards[0]) ? workCards[0] : undefined;
        if (first) {
          project(timeline, first, at.project);
          seen.add(first);
          pending.set(first, timeline);
        }
        timeline.eventCallback('onComplete', () => {
          for (const item of socials) pending.delete(item);
          if (first) pending.delete(first);
        });
      }

      for (const heading of headings) {
        onScroll(heading, 88, (timeline) => fade(timeline, [heading], distance.lg, duration.fade));
      }
      for (const card of workCards) {
        onScroll(card, 85, (timeline) => project(timeline, card));
      }
      for (const list of all('experience-list')) {
        const rows = all('experience-item', list).filter((row) => row.getBoundingClientRect().top >= innerHeight);
        if (!rows.length) continue;
        onScroll(rows[0], 85, (timeline) => {
          fade(timeline, rows, distance.lg, duration.fade, 0, mobile ? stagger.mobile : stagger.slow);
          for (const row of rows.slice(1)) pending.set(row, timeline);
          timeline.eventCallback('onStart', () => rows.forEach((row) => seen.add(row)));
          timeline.eventCallback('onComplete', () => rows.forEach((row) => pending.delete(row)));
        });
      }
      for (const footer of all('footer')) {
        onScroll(footer, 95, (timeline) => fade(timeline, [footer], distance.md, duration.magneticReturn));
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
