import type { ProjectsStrings } from '../../ui.types';

const projects: ProjectsStrings = {
  stackAria: (name) => `${name} stack`,
  linksAria: (name) => `${name} links`,
  backToWork: 'All work',
  gallery: 'Gallery',
  galleryAria: (name) => `${name} screenshots`,
  screenshotAlt: (name, index, total) => `${name}, screenshot ${index} of ${total}`,
  openScreenshotAria: (alt) => `Open ${alt}, enlarged`,
  projectCount: (num, total) => `Project ${num} / ${total}`,
  builtWith: 'Built with',
  facts: { role: 'Role', focus: 'Focus', shipped: 'Shipped', stack: 'Stack' },
  focusMobile: 'Web & mobile',
  focusWeb: 'Web application',
  techCount: (n) => `${n} technologies`,
  seeItLive: 'See it live',
  linkLabels: { repo: 'View source', live: 'Open project', playStore: 'Open in Google Play' },
  projectNav: 'Project navigation',
  previous: 'Previous',
  next: 'Next',
  startConversation: 'Start a conversation',
  lightbox: { title: 'Image preview', close: 'Close preview', loadError: 'This image could not be loaded.' },
  viewAllCta: 'View all projects',
  all: {
    title: 'All projects',
    kicker: (count) => `${count} projects, in full`,
    seoDescription: "Web, mobile, and interactive projects by Dendi' Setiawan, with descriptions, technologies used, and screenshots where available.",
    backHome: 'Back to home',
  },
};

export default projects;
