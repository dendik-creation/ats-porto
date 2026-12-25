export const duration = {
  instant: 0.10,
  fast: 0.18,
  normal: 0.30,
  medium: 0.45,
  slow: 0.65,
  entrance: 0.75,
  reveal: 0.90,
  magneticReturn: 0.60,
  fade: 0.55,
  metadata: 0.50,
  shortExit: 0.25,
  themeColors: 0.20,
  projectZoom: 1.05,
  initialProjectZoom: 0.95,
} as const;

export const distance = { xs: 2, sm: 4, md: 8, lg: 12, xl: 16, avatar: 6, title: 10, arrow: 3 } as const;
export const stagger = { fast: 0.04, normal: 0.06, slow: 0.08, mobile: 0.05 } as const;
export const ease = {
  default: 'power3.out',
  entrance: 'power3.out',
  reveal: 'power3.inOut',
  hover: 'power2.out',
  exit: 'power2.inOut',
  magnetic: 'elastic.out(1, 0.5)',
  themeExit: 'power2.in',
} as const;

export const scale = { avatarInitial: 0.90, avatarHover: 1.04, previewInitial: 1.035, previewHover: 1.025, pressed: 0.98, mobilePreview: 1.015, themeIcon: 0.75 } as const;
export const rotation = { themeIcon: 30 } as const;
export const at = { intro: 0.10, social: 0.30, heading: 0.45, project: 0.55, projectTitle: 0.40, projectDescription: 0.48 } as const;
export const revealFraction = 0.5;

export const finePointer = '(hover: hover) and (pointer: fine)';
export const desktopPointer = `(min-width: 1024px) and ${finePointer}`;
export const motionSelector = (name: string) => `[data-motion="${name}"]`;
