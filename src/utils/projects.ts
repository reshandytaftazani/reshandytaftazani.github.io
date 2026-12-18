import { getCollection, type CollectionEntry } from 'astro:content';

export async function getProjects() {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
}

export function projectCounts(entries: CollectionEntry<'projects'>[]) {
  const systems = entries.filter(p => p.data.type === 'project').length;
  const concepts = entries.filter(p => p.data.type === 'concept').length;
  return { systems, concepts };
}

export function countLabel(count: number, singular: string, plural = singular + 'S') {
  return count + ' ' + (count === 1 ? singular : plural);
}

export function twoDigits(value: number) {
  return String(value).padStart(2, '0');
}

export type ProjectSpec = CollectionEntry<'projects'>['data'] & { id: string };
