export const duration = {
  instant: 0.10,
  fast: 0.18,
  normal: 0.30,
  medium: 0.45,
  slow: 0.65,
  reveal: 0.90,
  magneticReturn: 0.60,
  shortExit: 0.25,
  themeColors: 0.20,
  projectZoom: 1.05,
  initialReveal: 0.65,
  pageCover: 0.35,
  pageReveal: 0.45,
  contentReveal: 0.40,
  contentOverlap: 0.20,
  mobileInitialReveal: 0.55,
  mobilePageCover: 0.30,
  mobilePageReveal: 0.40,
} as const;

export const distance = { sm: 4, md: 8, content: 6, arrow: 3 } as const;
export const ease = {
  default: 'power3.out',
  reveal: 'power3.inOut',
  initialReveal: 'power3.inOut',
  pageCover: 'power3.inOut',
  pageReveal: 'power3.inOut',
  contentReveal: 'power3.out',
  hover: 'power2.out',
  exit: 'power2.inOut',
  magnetic: 'elastic.out(1, 0.5)',
  themeExit: 'power2.in',
} as const;

export const scale = { avatarHover: 1.04, previewInitial: 1.035, previewHover: 1.025, pressed: 0.98, mobilePreview: 1.015, themeIcon: 0.75 } as const;
export const rotation = { themeIcon: 30 } as const;
export const revealFraction = 0.5;

export const desktopViewport = '(min-width: 1024px)';
export const reducedMotion = '(prefers-reduced-motion: reduce)';
export const finePointer = '(hover: hover) and (pointer: fine)';
export const desktopPointer = `${desktopViewport} and ${finePointer}`;
export const motionSelector = (name: string) => `[data-motion="${name}"]`;

const covered = { xPercent: 0, yPercent: 0 };
export const curtain = {
  covered,
  desktop: {
    start: { ...covered, xPercent: -100 },
    end: { ...covered, xPercent: 100 },
    initial: duration.initialReveal,
    cover: duration.pageCover,
    reveal: duration.pageReveal,
  },
  compact: {
    start: { ...covered, yPercent: 100 },
    end: { ...covered, yPercent: -100 },
    initial: duration.mobileInitialReveal,
    cover: duration.mobilePageCover,
    reveal: duration.mobilePageReveal,
  },
  initialTimeout: 1500,
  navigationTimeout: 6000,
} as const;
