import type { Project } from '../../data/cv';

const coverIndex: Record<string, number> = {
  keras: 2,
  'bi-booster': 2,
  'e-drawlab': 4,
  gamelaneka: 1,
};

export function projectCover(project: Project) {
  const images = project.images ?? [];
  const index = coverIndex[project.slug] ?? 0;
  return images[index]?.trim() || images.find((src) => src.trim())?.trim();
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
