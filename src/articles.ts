/** Funzioni comuni agli elenchi di articoli. */
export type Lang = 'it' | 'en';

/** Le versioni inglesi hanno id "<slug>-en" ma vivono in /en/blog/<slug>. */
export const articleHref = (id: string, lang: Lang) =>
  lang === 'en' ? `/en/blog/${id.replace(/-en$/, '')}` : `/blog/${id}`;

export const formatDate = (d: Date, lang: Lang, month: 'long' | 'short' = 'long') =>
  d.toLocaleDateString(lang === 'en' ? 'en-GB' : 'it-IT', { year: 'numeric', month, day: 'numeric' });
