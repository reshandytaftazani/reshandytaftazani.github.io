import type { ProjectSpec } from './projects';

export function projectCatalog(): ProjectSpec[] {
  const catalog = document.getElementById('project-catalog')?.textContent;
  return JSON.parse(catalog ?? '[]');
}
