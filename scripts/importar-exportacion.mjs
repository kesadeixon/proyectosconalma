#!/usr/bin/env node
// Carga única del histórico desde la exportación de Substack
// (Ajustes → Import/Export → Export → descargar el .zip).
//
// Uso:
//   node scripts/importar-exportacion.mjs ruta/al/export.zip
//   node scripts/importar-exportacion.mjs ruta/a/la/carpeta-descomprimida
//   Por defecto no toca las ediciones que ya están en la web (las recientes las trae el RSS);
//   añade --sobrescribir para rehacerlas también.
//   Añade --sin-red si no hay conexión: las imágenes quedan enlazadas a Substack
//   y la siguiente sincronización (sync.mjs) las descargará.
//
// Solo lee posts.csv y la carpeta posts/. El zip también trae tu lista de
// suscriptores: no lo subas nunca al repositorio (el .gitignore ya lo impide).

import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import AdmZip from 'adm-zip';
import { parse } from 'csv-parse/sync';
import { DIR_EDICIONES, PUBLICACION, escribirEdicion } from './lib/edicion.mjs';

const args = process.argv.slice(2);
const sinRed = args.includes('--sin-red');
const sobrescribir = args.includes('--sobrescribir');
const origen = args.find((a) => !a.startsWith('--'));

if (!origen || !existsSync(origen)) {
  console.error('Indica la ruta del .zip de exportación de Substack (o de la carpeta descomprimida).');
  process.exit(1);
}

// Acceso uniforme a zip o carpeta.
function abrir(ruta) {
  if (ruta.endsWith('.zip')) {
    const zip = new AdmZip(ruta);
    const entradas = zip.getEntries();
    const buscar = (nombre) => entradas.find((e) => e.entryName === nombre || e.entryName.endsWith('/' + nombre));
    return {
      leer: async (nombre) => buscar(nombre)?.getData().toString('utf8') ?? null,
    };
  }
  return {
    leer: async (nombre) => {
      const f = path.join(ruta, nombre);
      return existsSync(f) ? readFile(f, 'utf8') : null;
    },
  };
}

// La exportación no incluye la imagen de portada; la pedimos a la web pública de Substack.
async function portadaDe(slug) {
  if (sinRed) return undefined;
  try {
    const res = await fetch(`${PUBLICACION}/api/v1/posts/${encodeURIComponent(slug)}`);
    if (!res.ok) return undefined;
    return (await res.json()).cover_image || undefined;
  } catch {
    return undefined;
  }
}

async function main() {
  const fuente = abrir(origen);
  const csv = await fuente.leer('posts.csv');
  if (!csv) throw new Error('No encuentro posts.csv en la exportación.');

  const filas = parse(csv, { columns: true, skip_empty_lines: true });
  const publicadas = filas.filter((f) => String(f.is_published).toLowerCase() === 'true' && (!f.type || f.type === 'newsletter'));
  console.log(`${publicadas.length} ediciones publicadas en la exportación (de ${filas.length} filas). Destino: ${DIR_EDICIONES}`);

  const resumen = { nueva: 0, actualizada: 0, 'sin cambios': 0, bloqueada: 0, 'sin cuerpo': 0, 'ya estaba': 0 };
  for (const f of publicadas) {
    const postId = f.post_id; // "123456789.la-empresa-jeta"
    const slug = postId.slice(postId.indexOf('.') + 1);
    if (!sobrescribir && existsSync(path.join(DIR_EDICIONES, slug, 'index.md'))) {
      resumen['ya estaba']++;
      continue;
    }
    const html = await fuente.leer(`posts/${postId}.html`);
    if (!html) {
      resumen['sin cuerpo']++;
      console.warn(`  ⚠ Falta el HTML de "${f.title}"; se omite.`);
      continue;
    }
    const resultado = await escribirEdicion(
      {
        slug,
        tituloOriginal: f.title,
        subtitulo: f.subtitle,
        fecha: new Date(f.post_date),
        urlSubstack: `${PUBLICACION}/p/${slug}`,
        portadaUrl: await portadaDe(slug),
        html,
      },
      { descargar: !sinRed },
    );
    resumen[resultado]++;
    console.log(`  ${resultado.padEnd(11)} ${f.title}`);
  }
  console.log(
    `Hecho: ${resumen.nueva} nuevas, ${resumen.actualizada} actualizadas, ${resumen['sin cambios']} sin cambios` +
      (resumen.bloqueada ? `, ${resumen.bloqueada} bloqueadas` : '') +
      (resumen['sin cuerpo'] ? `, ${resumen['sin cuerpo']} sin cuerpo` : '') +
      (resumen['ya estaba'] ? `, ${resumen['ya estaba']} que ya estaban (no se tocan)` : '') +
      '.',
  );
  if (sinRed) console.log('Las imágenes siguen enlazadas a Substack; la próxima sincronización las descargará.');
}

main().catch((e) => {
  console.error(`✖ La importación ha fallado: ${e.message}`);
  process.exit(1);
});
