import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../data/site';

export type Project = CollectionEntry<'projects'>;

export const slugOf = (entry: Project) => entry.id.split('/').pop()!;

export async function getProjects(lang: Lang): Promise<Project[]> {
  const entries = await getCollection('projects', (e) => e.data.lang === lang);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** Pasangan bahasa lain dengan slug yang sama, jika ada. */
export async function getCounterpart(entry: Project): Promise<Project | undefined> {
  const other: Lang = entry.data.lang === 'id' ? 'en' : 'id';
  const entries = await getProjects(other);
  return entries.find((e) => slugOf(e) === slugOf(entry));
}
