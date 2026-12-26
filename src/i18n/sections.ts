import { getCV, t, type Locale } from './index';

export const sectionId = {
  projects: 'project',
  experience: 'experience',
  skills: 'skill',
  volunteer: 'volunteer',
  credentials: 'credential',
  contact: 'contact',
} as const;

export function portfolioSections(locale: Locale) {
  const { work, volunteer } = getCV(locale);
  const { sections, certifications } = t(locale);

  return [
    { id: sectionId.projects, title: sections.projects.title },
    ...(work.length ? [{ id: sectionId.experience, title: sections.experience.title }] : []),
    { id: sectionId.skills, title: sections.skills.title },
    ...(volunteer.length ? [{ id: sectionId.volunteer, title: sections.volunteer.title }] : []),
    { id: sectionId.credentials, title: certifications.list.title },
    { id: sectionId.contact, title: sections.contact.title },
  ];
}
