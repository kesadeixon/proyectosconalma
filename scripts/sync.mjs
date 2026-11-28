#!/usr/bin/env node
// Lee el RSS de Substack y crea o actualiza cada edición en src/content/ediciones/<slug>/.
// Uso: node scripts/sync.mjs
// Variables opcionales: SUBSTACK_URL (publicación) o SUBSTACK_FEED (URL completa del feed).

import { XMLParser } from 'fast-xml-parser';
import { DIR_EDICIONES, PUBLICACION, escribirEdicion, localizarPendientes, slugDesdeUrl } from './lib/edicion.mjs';

const FEED = process.env.SUBSTACK_FEED || `${PUBLICACION}/feed`;

async function leerFeed() {
  const res = await fetch(FEED, { headers: { 'user-agent': 'proyectosconalma.es (sincronizacion)' } });
  if (!res.ok) throw new Error(`El feed respondió ${res.status} ${res.statusText}`);
  const xml = await res.text();
  const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_', cdataPropName: false });
  const datos = parser.parse(xml);
  const items = datos?.rss?.channel?.item;
  if (!items) throw new Error('El feed no tiene ediciones (¿URL correcta?)');
  return Array.isArray(items) ? items : [items];
}

async function main() {
  console.log(`Leyendo ${FEED}`);
  const items = await leerFeed();
  console.log(`${items.length} ediciones en el feed. Destino: ${DIR_EDICIONES}`);

  const resumen = { nueva: 0, actualizada: 0, 'sin cambios': 0, bloqueada: 0 };
  for (const item of items) {
    const urlSubstack = String(item.link).trim();
    const html = item['content:encoded'];
    if (!html) {
      console.warn(`  ⚠ "${item.title}" no trae contenido en el feed; se omite.`);
      continue;
    }
    const resultado = await escribirEdicion({
      slug: slugDesdeUrl(urlSubstack),
      tituloOriginal: String(item.title),
      subtitulo: item.description ? String(item.description) : undefined,
      fecha: new Date(item.pubDate),
      urlSubstack,
      portadaUrl: item.enclosure?.['@_url'],
      html: String(html),
    });
    resumen[resultado]++;
    if (resultado !== 'sin cambios') console.log(`  ${resultado.padEnd(11)} ${String(item.title).trim()}`);
  }

  const localizadas = await localizarPendientes();
  console.log(
    `Hecho: ${resumen.nueva} nuevas, ${resumen.actualizada} actualizadas, ${resumen['sin cambios']} sin cambios` +
      (resumen.bloqueada ? `, ${resumen.bloqueada} bloqueadas` : '') +
      (localizadas ? `, imágenes descargadas en ${localizadas} ediciones antiguas` : '') +
      '.',
  );
}

main().catch((e) => {
  console.error(`✖ La sincronización ha fallado: ${e.message}`);
  process.exit(1);
});
