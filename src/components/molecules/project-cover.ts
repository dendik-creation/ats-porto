import type { Project } from '../../data/cv';

export function projectCover(project: Project) {
  return project.images?.find((src) => src.trim())?.trim();
}

export function groupProjectsForArchive(projects: readonly Project[]) {
  const cards: Project[] = [];
  const rows: Project[] = [];

  for (const project of [...projects].sort((a, b) => (b.date || '').localeCompare(a.date || ''))) {
    const group = projectCover(project) ? cards : rows;
    group.push(project);
  }

  return { cards, rows };
}
