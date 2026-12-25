import { gsap } from 'gsap';
import { desktopPointer, distance, duration, ease, finePointer, motionSelector, rotation, scale } from './tokens';

export function setupInteractions() {
  const events = new AbortController();
  const { signal } = events;
  const fine = matchMedia(finePointer);
  const desktop = matchMedia(desktopPointer);
  const root = document.documentElement;
  const all = (name: string, scope: ParentNode = document) => [...scope.querySelectorAll<HTMLElement>(motionSelector(name))];
  const tweens = new Map<Element, gsap.core.Tween>();

  function animate(target: Element, vars: gsap.TweenVars) {
    tweens.get(target)?.kill();
    const tween = gsap.to(target, {
      overwrite: 'auto', ...vars,
      onComplete: () => { tweens.delete(target); },
    });
    tweens.set(target, tween);
  }

  function closest(target: EventTarget | null, name: string) {
    return target instanceof Element ? target.closest<HTMLElement>(motionSelector(name)) : null;
  }

  function underline(link: HTMLElement, entered: boolean) {
    animate(link, {
      '--motion-underline-start': entered ? '0%' : '100%',
      '--motion-underline-end': '100%',
      duration: entered ? duration.normal : duration.shortExit, ease: ease.reveal,
      ...(!entered && { clearProps: '--motion-underline-start,--motion-underline-end' }),
    });
  }

  // Delegate so the introduction link keeps its interactions after SplitText restores the markup.
  document.addEventListener('pointerover', (event) => {
    const link = closest(event.target, 'link');
    if (fine.matches && event.pointerType !== 'touch' && link && link !== closest(event.relatedTarget, 'link')) underline(link, true);
  }, { signal });
  document.addEventListener('pointerout', (event) => {
    const link = closest(event.target, 'link');
    if (fine.matches && event.pointerType !== 'touch' && link && !link.matches(':focus-visible') && link !== closest(event.relatedTarget, 'link')) underline(link, false);
  }, { signal });
  document.addEventListener('focusin', (event) => {
    const link = closest(event.target, 'link');
    if (link?.matches(':focus-visible')) underline(link, true);
  }, { signal });
  document.addEventListener('focusout', (event) => {
    const link = closest(event.target, 'link');
    if (link && !(fine.matches && link.matches(':hover'))) underline(link, false);
  }, { signal });
  fine.addEventListener('change', () => {
    for (const link of all('link')) {
      if (link.style.getPropertyValue('--motion-underline-end') && !link.matches(':focus-visible')) underline(link, false);
    }
  }, { signal });

  const cards = all('project').map((card) => {
    const [image] = all('project-hover-image', card);
    const [arrow] = all('project-arrow', card);
    const [description] = all('project-description', card);
    let hovered = false;
    let pressed = false;
    const update = () => {
      const active = hovered || card.matches(':focus-visible');
      if (image) animate(image, {
        scale: pressed ? scale.pressed : active ? scale.previewHover : 1,
        duration: pressed ? duration.instant : duration.medium, ease: ease.default,
      });
      if (arrow) animate(arrow, {
        x: active ? distance.arrow : 0, y: active ? -distance.arrow : 0,
        duration: active ? duration.normal : duration.medium, ease: ease.default,
      });
      animate(description, {
        '--motion-project-contrast': active ? '100%' : '0%', duration: duration.shortExit, ease: ease.hover,
      });
    };
    card.addEventListener('pointerenter', (event) => {
      if (!fine.matches || event.pointerType === 'touch') return;
      hovered = true;
      update();
    }, { signal });
    card.addEventListener('pointerleave', releaseHover, { signal });
    card.addEventListener('pointerdown', () => { pressed = true; update(); }, { signal });
    const release = () => { pressed = false; update(); };
    card.addEventListener('pointerup', release, { signal });
    card.addEventListener('pointercancel', release, { signal });
    card.addEventListener('focus', update, { signal });
    card.addEventListener('blur', update, { signal });
    fine.addEventListener('change', releaseHover, { signal });
    function releaseHover() {
      if (!hovered && !pressed) return;
      hovered = pressed = false;
      update();
    }
    return { image, arrow, description };
  });

  const highlights = all('highlight-list').map((list) => {
    const highlight = document.createElement('li');
    highlight.className = 'motion-highlight';
    highlight.setAttribute('aria-hidden', 'true');
    list.append(highlight);
    let hovered: HTMLElement | null = null;
    let focused: HTMLElement | null = null;

    function update() {
      const row = hovered ?? focused;
      if (!row) {
        animate(highlight, { opacity: 0, duration: duration.shortExit, ease: ease.default });
        return;
      }
      const { top, height } = row.getBoundingClientRect();
      const y = top - list.getBoundingClientRect().top - distance.sm;
      highlight.style.height = `${height + distance.md}px`;
      if (Number(gsap.getProperty(highlight, 'opacity')) === 0) gsap.set(highlight, { y });
      animate(highlight, { y, opacity: 1, duration: duration.shortExit, ease: ease.default });
    }

    list.addEventListener('pointerover', (event) => {
      const row = closest(event.target, 'highlight-row');
      if (!fine.matches || event.pointerType === 'touch' || !row || row === hovered) return;
      hovered = row;
      update();
    }, { signal });
    list.addEventListener('pointerleave', () => { hovered = null; update(); }, { signal });
    list.addEventListener('focusin', (event) => {
      if (!(event.target instanceof Element) || !event.target.matches(':focus-visible')) return;
      focused = closest(event.target, 'highlight-row');
      update();
    }, { signal });
    list.addEventListener('focusout', (event) => {
      if (closest(event.relatedTarget, 'highlight-row') === focused) return;
      focused = null;
      update();
    }, { signal });
    fine.addEventListener('change', () => { hovered = null; update(); }, { signal });
    const observer = new ResizeObserver(() => { if (hovered || focused) update(); });
    observer.observe(list);
    for (const row of all('highlight-row', list)) observer.observe(row);
    return () => { observer.disconnect(); highlight.remove(); };
  });

  const avatarContext = gsap.context(() => {
    const [avatar] = all('avatar');
    const visual = avatar && all('avatar-visual', avatar)[0];
    if (!visual) return;
    const xTo = gsap.quickTo(visual, 'x', { duration: duration.normal, ease: ease.default });
    const yTo = gsap.quickTo(visual, 'y', { duration: duration.normal, ease: ease.default });
    const clamp = gsap.utils.clamp(-distance.sm, distance.sm);
    let bounds: { x: number; y: number; width: number; height: number } | undefined;

    function measure() {
      const rect = avatar.getBoundingClientRect();
      bounds = { x: rect.left + scrollX + rect.width / 2, y: rect.top + scrollY + rect.height / 2, width: rect.width, height: rect.height };
    }

    function reset() {
      if (!bounds) return;
      bounds = undefined;
      xTo.tween.pause();
      yTo.tween.pause();
      // Keep the reusable quickTo tweens alive when the return tween takes over.
      tweens.get(visual)?.kill();
      tweens.set(visual, gsap.to(visual, {
        x: 0, y: 0, scale: 1, duration: duration.magneticReturn, ease: ease.magnetic,
        onComplete: () => { tweens.delete(visual); },
      }));
    }

    avatar.addEventListener('pointerenter', (event) => {
      if (!desktop.matches || event.pointerType === 'touch') return;
      measure();
      animate(visual, { scale: scale.avatarHover, duration: duration.normal, ease: ease.default, overwrite: false });
    }, { signal });
    avatar.addEventListener('pointermove', (event) => {
      if (!bounds || event.pointerType === 'touch') return;
      xTo(clamp((event.pageX - bounds.x) * 2 * distance.sm / bounds.width));
      yTo(clamp((event.pageY - bounds.y) * 2 * distance.sm / bounds.height));
    }, { signal });
    avatar.addEventListener('pointerleave', reset, { signal });
    desktop.addEventListener('change', reset, { signal });
    window.addEventListener('resize', () => { if (bounds) measure(); }, { signal });
  });

  const [toggle] = all('theme-toggle');
  const icons = toggle ? [...toggle.querySelectorAll('svg')] : [];
  let theme: gsap.core.Timeline | undefined;
  function finishTheme() {
    toggle?.removeAttribute('data-theme-animating');
    root.removeAttribute('data-motion-theme');
    if (icons.length) gsap.set(icons, { clearProps: 'opacity,transform,transformOrigin' });
  }
  toggle?.addEventListener('theme:before-change', () => {
    root.setAttribute('data-motion-theme', '');
    // Establish the old colors with transitions enabled before the theme tokens change.
    getComputedStyle(root).getPropertyValue('background-color');
  }, { signal });
  toggle?.addEventListener('theme:change', () => {
    const outgoingIndex = toggle.getAttribute('aria-pressed') === 'true' ? 0 : 1;
    const outgoing = icons[outgoingIndex];
    const incoming = icons[1 - outgoingIndex];
    theme?.kill();
    if (!toggle.hasAttribute('data-theme-animating')) {
      toggle.setAttribute('data-theme-animating', '');
      gsap.set(outgoing, { opacity: 1, scale: 1, rotation: 0 });
      gsap.set(incoming, { opacity: 0, scale: scale.themeIcon, rotation: rotation.themeIcon });
    }
    theme = gsap.timeline({ onComplete: finishTheme })
      .to(outgoing, { opacity: 0, scale: scale.themeIcon, rotation: -rotation.themeIcon, duration: duration.fast, ease: ease.themeExit }, 0)
      .to(incoming, { opacity: 1, scale: 1, rotation: 0, duration: duration.shortExit, ease: ease.default }, 0);
  }, { signal });

  root.style.setProperty('--motion-theme-duration', `${duration.themeColors}s`);
  root.style.setProperty('--motion-highlight-x', `${distance.md}px`);
  root.setAttribute('data-motion-active', '');
  return () => {
    events.abort();
    for (const tween of tweens.values()) tween.kill();
    tweens.clear();
    avatarContext.revert();
    const [avatar] = all('avatar-visual');
    if (avatar) gsap.set(avatar, { clearProps: 'transform' });
    theme?.kill();
    finishTheme();
    for (const link of all('link')) {
      link.style.removeProperty('--motion-underline-start');
      link.style.removeProperty('--motion-underline-end');
    }
    for (const { image, arrow, description } of cards) {
      if (image) gsap.set(image, { clearProps: 'transform' });
      if (arrow) gsap.set(arrow, { clearProps: 'transform' });
      description.style.removeProperty('--motion-project-contrast');
    }
    for (const removeHighlight of highlights) removeHighlight();
    root.style.removeProperty('--motion-theme-duration');
    root.style.removeProperty('--motion-highlight-x');
    root.removeAttribute('data-motion-active');
  };
}
