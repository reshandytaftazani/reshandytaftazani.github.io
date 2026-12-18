import rss from '@astrojs/rss';
import { getNotes } from '../utils/notes';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const siteUrl = context.site!.origin;
  const sortedNotes = await getNotes();
  return rss({
    stylesheet: '/rss-style.xsl',
    title: 'Reshandy Taftazani — Technical Field Notes & Engineering Journal',
    description: 'Technical notes on model evaluation, feature stores and Python inference workers by Reshandy Taftazani.',
    site: siteUrl,
    items: sortedNotes.map((note) => ({
      title: note.data.title,
      pubDate: new Date(note.data.publishedAt),
      description: `${note.data.subtitle} — ${note.data.abstract}`,
      link: `/notes/${note.id}/`,
      categories: [note.data.category],
      author: 'reshandy.taftazani@ui.ac.id (Reshandy Taftazani Aulya)',
    })),
    customData: `<language>en-us</language><atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml"/>`,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
    },
  });
}
