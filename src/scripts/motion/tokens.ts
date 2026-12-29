export const duration = {
  fast: 0.18,
  normal: 0.30,
  medium: 0.45,
  magneticReturn: 0.60,
  shortExit: 0.25,
  themeColors: 0.20,
  pageExit: 0.16,
  pageEnter: 0.32,
  initialEnter: 0.38,
  initialStagger: 0.04,
  reveal: 0.55,
} as const;

export const distance = { sm: 4, md: 8, content: 6, arrow: 3, pageExit: 6, pageEnter: 10, reveal: 18 } as const;
export const blur = { pageExit: 4, pageEnter: 6, reveal: 6 } as const;
export const ease = {
  default: 'power3.out',
  reveal: 'power3.inOut',
  pageExit: 'power2.in',
  pageEnter: 'power3.out',
  hover: 'power2.out',
  exit: 'power2.inOut',
  magnetic: 'elastic.out(1, 0.5)',
  themeExit: 'power2.in',
} as const;

export const scale = { avatarHover: 1.04, themeIcon: 0.75 } as const;
export const rotation = { themeIcon: 30 } as const;

export const desktopViewport = '(min-width: 1024px)';
export const reducedMotion = '(prefers-reduced-motion: reduce)';
export const finePointer = '(hover: hover) and (pointer: fine)';
export const desktopPointer = `${desktopViewport} and ${finePointer}`;
export const motionSelector = (name: string) => `[data-motion="${name}"]`;


export const initialTimeout = 1500;
