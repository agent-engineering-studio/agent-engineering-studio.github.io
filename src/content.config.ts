import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projectSchema = z.object({
  name: z.string(),
  repo: z.string().url(),
  docs: z.string().url().optional(),
});

const datasetSchema = z.object({
  /** Nome del dataset, es. "e-ITALICA". */
  name: z.string(),
  /** Chi lo pubblica, es. "CNR IRPI". */
  publisher: z.string(),
  url: z.string().url(),
  license: z.string(),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** Titolo breve per l'elenco in home. Se manca si usa `title`. */
    shortTitle: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string().default('Giuseppe Zileni'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    lang: z.enum(['it', 'en']).default('it'),
    /** Rubrica a cui appartiene l'articolo (es. 'opendata'). Facoltativo. */
    series: z.string().optional(),
    /** Progetto open source raccontato dall'articolo: repository e sito GitHub Pages. */
    /** Uno o più progetti: un aggiornamento comune a più librerie li elenca tutti. */
    project: z.union([projectSchema, z.array(projectSchema).min(1)]).optional(),
    /** Fonti di dati aperti usate dall'articolo: evidenziate nell'articolo e nella pagina della rubrica. */
    datasets: z.array(datasetSchema).optional(),
  }),
});

export const collections = { blog };
