import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Satu file Markdown = satu studi kasus dalam satu bahasa.
// Lokasi: src/content/projects/<id|en>/<slug>.md. Slug yang sama di kedua folder
// menandai pasangan terjemahan (versi lengkap + versi ringkas).
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    lang: z.enum(['id', 'en']),
    /** full = versi sumber lengkap; summary = versi ringkas (≤ 300 kata) */
    kind: z.enum(['full', 'summary']),
    order: z.number(),
    /** Gambar sampul SVG di public/images/ (mis. /images/cover-spbe.svg) */
    cover: z.string().optional(),
    coverAlt: z.string().default(''),
    status: z.enum(['wip', 'done']),
    /** true = isi belum diverifikasi pemilik; halaman menampilkan label Draf */
    draft: z.boolean().default(false),
    year: z.string(),
    role: z.string(),
    tags: z.array(z.string()).min(1),
    /** Satu baris hasil untuk kartu proyek */
    result: z.string(),
    /** Meta description (≤ 160 karakter) */
    description: z.string().max(170),
    metrics: z
      .array(z.object({ value: z.string(), label: z.string() }))
      .max(3)
      .default([]),
  }),
});

export const collections = { projects };
