import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITIO } from '../config';

export async function GET(context) {
  const ediciones = (await getCollection('ediciones', ({ data }) => !data.borrador)).sort(
    (a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf(),
  );
  return rss({
    title: SITIO.newsletter,
    description: SITIO.descripcion,
    site: context.site,
    customData: '<language>es-es</language>',
    items: ediciones.map((e) => ({
      title: [e.data.emoji, e.data.titulo].filter(Boolean).join(' '),
      description: e.data.subtitulo,
      pubDate: e.data.fecha,
      link: `/ediciones/${e.id}/`,
    })),
  });
}
