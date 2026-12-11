import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getRelativeLocaleUrl } from 'astro:i18n';

export const GET: APIRoute = async ({ site }) => {
  const articles = await getCollection('articles');
  const paths = [
    ...['fr', 'ja'].flatMap(locale => [
      getRelativeLocaleUrl(locale),
      getRelativeLocaleUrl(locale, 'actions/'),
    ]),
    ...articles.map(({ data }) =>
      getRelativeLocaleUrl(data.locale, `publications/${data.publication.id}/`)
    ),
  ];

  const entries = [...new Set(paths)].sort().map(path => {
    const url = new URL(path, site).href.replaceAll('&', '&amp;');
    return `  <url><loc>${url}</loc></url>`;
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
