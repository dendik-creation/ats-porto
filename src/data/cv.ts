// Type definitions for the portfolio content model.
// This file defines types. Data lives in src/i18n/cv.

export interface Profile {
  network: string;
  username: string;
  url: string;
}

export interface Work {
  slug: string; // stable, locale-independent URL id
  name: string;
  logo?: string; // path to an optional organization logo
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  summary: string;
  highlights: string[];
  keywords: string[]; // technologies used in the role
}

export interface SkillGroup {
  name: string;
  keywords: string[];
}

export interface ProjectLinks {
  repo?: string;      // GitHub / source
  live?: string;      // deployed web app
  playStore?: string; // Google Play listing
}

export interface Project {
  slug: string;       // stable, locale-independent URL ID, independent of the project name
  name: string;
  description: string;
  cardDescription?: string;
  detailSummary?: string;
  screenshotCaption?: string;
  seoDescription: string;
  date: string;
  role: string;       // Dendi's responsibility on the project
  keywords: string[];
  links?: ProjectLinks; // any empty/omitted URL is never rendered
  images?: string[];    // paths into /public, e.g. '/projects/bi-booster/01.jpg'
  isPin: boolean;       // true = featured in the landing page's project section
}

export interface Certificate {
  slug: string; // stable, locale-independent URL id
  type: 'certification' | 'award';
  isPin: boolean; // true = shown in Awards & certifications on the homepage
  name: string;
  issuer: string;
  date: string;
  endDate?: string;
  summary: string;
  detailSummary?: string;
  image: string; // single certificate/award image, e.g. from /public or a placeholder
  credentialId?: string;
  url?: string;
}

export interface Volunteer {
  slug: string; // stable, locale-independent URL id
  organization: string;
  logo?: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  summary: string;
  highlights: string[];
}

export interface Language {
  name: string;
  level: string; // short badge label
  note?: string; // honest nuance, one line
}

export interface CV {
  basics: {
    name: string;
    siteName: string; // the portfolio brand name used in search and WebSite schema
    label: string;
    email: string;
    url: string;
    cvUrl: string; // link to the downloadable/viewable CV file
    summary: string;
    seoDescription: string;
    location: { city: string; countryCode: string; region: string };
    profiles: Profile[];
  };
  work: Work[];
  volunteer: Volunteer[];
  skills: SkillGroup[];
  projects: Project[];
  certificates: Certificate[];
  languages: Language[];
}
