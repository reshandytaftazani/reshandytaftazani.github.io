import { getCollection, type CollectionEntry } from 'astro:content';

export async function getNotes() {
  return (await getCollection('notes')).sort((a,b) => b.data.publishedAt.localeCompare(a.data.publishedAt));
}

export function readingTime(note: CollectionEntry<'notes'>) {
  return note.body ? Math.ceil(note.body.trim().split(/\s+/).length / 200) + ' min read' : note.data.readingTime;
}
