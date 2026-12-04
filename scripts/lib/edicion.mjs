// Conversión de una edición de Substack (HTML) a una carpeta con Markdown e imágenes.
// La usan tanto la sincronización por RSS (sync.mjs) como la carga del histórico
// desde la exportación de Substack (importar-exportacion.mjs).

import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import * as cheerio from 'cheerio';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';

export const PUBLICACION = (process.env.SUBSTACK_URL || 'https://proyectosconalmaytecnologia.substack.com').replace(/\/$/, '');
export const DIR_EDICIONES = path.resolve(process.env.EDICIONES_DIR || 'src/content/ediciones');

const HOST_PUBLICACION = new URL(PUBLICACION).host;
const UA = 'proyectosconalma.es (sincronizacion de la newsletter propia)';

// ---------------------------------------------------------------------------
// Títulos, slugs y fechas
// ---------------------------------------------------------------------------

// Los títulos de PAT empiezan por un emoji ("🫪 La empresa jeta"). Lo separamos
// para usarlo como marca visual y que no ensucie el título ni la URL.
const EMOJI_INICIAL =
  /^\s*(\p{Regional_Indicator}{2}|\p{Extended_Pictographic}(?:️|\p{Emoji_Modifier}|‍\p{Extended_Pictographic}️?)*)\s*/u;

// Substack manda el título y el subtítulo del RSS con entidades HTML ("S&#237;" en vez de "Sí").
export function decodificar(texto) {
  if (!texto) return texto;
  return cheerio.load(`<p>${texto}</p>`, null, false)('p').text();
}

export function separarEmoji(tituloOriginal) {
  const limpio = (decodificar(tituloOriginal) || '').replace(/\s+/g, ' ').trim();
  const m = limpio.match(EMOJI_INICIAL);
  if (!m) return { emoji: undefined, titulo: limpio };
  return { emoji: m[1], titulo: limpio.slice(m[0].length).trim() };
}

export function slugDesdeUrl(url) {
  const { pathname } = new URL(url);
  const partes = pathname.split('/').filter(Boolean);
  const i = partes.indexOf('p');
  return decodeURIComponent(i >= 0 ? partes[i + 1] : partes.at(-1));
}

// ---------------------------------------------------------------------------
// Limpieza del HTML de Substack
// ---------------------------------------------------------------------------

function datosEmbed($el) {
  try {
    return JSON.parse($el.attr('data-attrs') || '{}');
  } catch {
    return {};
  }
}

function esEnlaceDePublicacion(href) {
  try {
    const u = new URL(href);
    return u.host === HOST_PUBLICACION && u.pathname.startsWith('/p/');
  } catch {
    return false;
  }
}

/**
 * Deja el HTML de Substack en HTML "normal": sin botones de suscripción,
 * sin envoltorios de imagen, con notas al pie convertibles y con los enlaces
 * a otras ediciones apuntando a la propia web.
 */
export function limpiarHtml(html) {
  const $ = cheerio.load(html || '', null, false);

  $('script, style, noscript, svg, .image-link-expand, .share-dialog, .subscription-widget-wrap, .subscription-widget-wrap-editor, .subscribe-widget, .poll-embed').remove();

  // Enlaces vacíos (Substack a veces envuelve solo un espacio): se quedan en el espacio, sin enlace.
  $('a').each((_, el) => {
    const $a = $(el);
    if (!$a.text().trim() && !$a.find('img, picture, video, iframe').length) $a.replaceWith(' ');
  });

  // Botones: los de suscribirse/compartir sobran; los que enlazan a otra cosa se quedan como enlace.
  $('.button-wrapper, .captioned-button-wrap').each((_, el) => {
    const $el = $(el);
    const $a = $el.find('a').first();
    const href = $a.attr('href') || '';
    const texto = $a.text().trim();
    if (!href || /\/subscribe|action=share|\/share|\/comments|\/leaderboard|\/about/.test(href) || !texto) {
      $el.remove();
    } else {
      $el.replaceWith(`<p><a href="${href}">${texto}</a></p>`);
    }
  });

  // Vídeos de YouTube: iframe sin cookies.
  $('.youtube-wrap').each((_, el) => {
    const $el = $(el);
    const id = datosEmbed($el).videoId || ($el.attr('id') || '').replace(/^youtube2-/, '');
    $el.replaceWith(
      id
        ? `<p><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="Vídeo de YouTube" loading="lazy" allowfullscreen></iframe></p>`
        : '',
    );
  });

  // Tarjetas de otros posts, tuits y demás incrustados: se quedan como enlace.
  $('.embedded-post-wrap, .digest-post-embed, .twitter-embed, .instagram-embed, .tiktok-wrap, .bluesky-wrap, .embedded-publication-wrap, .apple-podcast-container, .spotify-wrap').each((_, el) => {
    const $el = $(el);
    const d = datosEmbed($el);
    const url = d.url || d.canonical_url || $el.find('a').first().attr('href');
    const texto = d.title || d.name || $el.find('a').first().text().trim() || url;
    $el.replaceWith(url ? `<p><a href="${url}">${texto}</a></p>` : '');
  });

  // Imágenes con pie: <div class="captioned-image-container"><figure>…<img>…<figcaption>
  $('figure').each((_, el) => {
    const $fig = $(el);
    const $img = $fig.find('img').first();
    if (!$img.length) return;
    const src = $img.attr('src');
    const alt = ($img.attr('alt') || '').trim();
    const $pie = $fig.find('figcaption').first();
    $pie.find('em, i').each((_, x) => { $(x).replaceWith($(x).html()); });
    const pie = $pie.html()?.trim();
    const bloque = `<p><img src="${src}" alt="${alt.replace(/"/g, '&quot;')}"></p>` + (pie ? `<p><em>${pie}</em></p>` : '');
    const $contenedor = $fig.closest('.captioned-image-container');
    ($contenedor.length ? $contenedor : $fig).replaceWith(bloque);
  });
  $('picture').each((_, el) => {
    const $img = $(el).find('img').first();
    $(el).replaceWith($img.length ? $.html($img) : '');
  });
  $('a.image-link').each((_, el) => {
    $(el).replaceWith($(el).find('img').first());
  });
  $('img').each((_, el) => {
    const $img = $(el);
    for (const a of ['srcset', 'sizes', 'width', 'height', 'class', 'data-attrs', 'loading', 'fetchpriority']) $img.removeAttr(a);
  });

  // <li><p>texto</p></li> → <li>texto</li>, para que las listas queden compactas.
  $('li').each((_, el) => {
    const $li = $(el);
    const hijos = $li.children();
    if (hijos.length === 1 && hijos.first().is('p')) hijos.first().replaceWith(hijos.first().html());
  });

  $('.pullquote').each((_, el) => {
    $(el).replaceWith(`<blockquote>${$(el).html()}</blockquote>`);
  });

  // Notas al pie de Substack → notas de Markdown ([^1]).
  const notas = [];
  $('div.footnote').each((_, el) => {
    const $el = $(el);
    const n = $el.find('.footnote-number').first().text().trim() || String(notas.length + 1);
    const texto = $el
      .find('.footnote-content')
      .children()
      .map((_, p) => $(p).html())
      .get()
      .join(' ');
    notas.push({ n, html: texto || $el.find('.footnote-content').html() || '' });
    $el.remove();
  });
  $('a.footnote-anchor').each((_, el) => {
    const n = $(el).text().trim();
    $(el).replaceWith(`⟦NOTA:${n}⟧`);
  });
  for (const nota of notas) $.root().append(`<p>⟦DEFNOTA:${nota.n}⟧ ${nota.html}</p>`);

  // Enlaces a otras ediciones → rutas de la web propia. Fuera parámetros de seguimiento.
  $('a[href]').each((_, el) => {
    const $a = $(el);
    const href = $a.attr('href');
    if (esEnlaceDePublicacion(href)) {
      $a.attr('href', `/ediciones/${slugDesdeUrl(href)}/`);
      return;
    }
    try {
      const u = new URL(href);
      for (const k of [...u.searchParams.keys()]) if (k.startsWith('utm_')) u.searchParams.delete(k);
      $a.attr('href', u.toString());
    } catch {
      /* enlaces relativos o mailto: se dejan tal cual */
    }
  });

  // Párrafos vacíos.
  $('p').each((_, el) => {
    const $p = $(el);
    if (!$p.text().trim() && !$p.find('img, iframe').length) $p.remove();
  });

  const soloSuscriptores = $('.paywall, .paywall-jump').length > 0;
  $('.paywall, .paywall-jump').remove();

  return { html: $.html(), soloSuscriptores };
}

// ---------------------------------------------------------------------------
// HTML → Markdown
// ---------------------------------------------------------------------------

const turndown = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced',
  emDelimiter: '_',
  bulletListMarker: '-',
  hr: '---',
});
turndown.use(gfm);
turndown.keep(['iframe']);

export function htmlAMarkdown(html) {
  return turndown
    .turndown(html)
    .replace(/⟦DEFNOTA:([^⟧]+)⟧\s*/g, '[^$1]: ')
    .replace(/⟦NOTA:([^⟧]+)⟧/g, '[^$1]')
    .replace(/^(\s*)-   /gm, '$1- ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// ---------------------------------------------------------------------------
// Imágenes
// ---------------------------------------------------------------------------

const EXTENSIONES = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
  'image/svg+xml': 'svg',
};

const hash = (s) => createHash('sha1').update(s).digest('hex').slice(0, 10);

async function buscarExistente(dir, base) {
  if (!existsSync(dir)) return null;
  const f = (await readdir(dir)).find((n) => n.startsWith(base + '.'));
  return f || null;
}

// La exportación de Substack enlaza los originales a tamaño completo (a veces varios MB).
// Los pedimos a través del CDN de Substack, redimensionados como en la propia newsletter.
function urlOptimizada(url) {
  return new URL(url).host === 'substack-post-media.s3.amazonaws.com'
    ? `https://substackcdn.com/image/fetch/w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/${encodeURIComponent(url)}`
    : url;
}

/** Descarga una imagen a `dir` como `<base>.<ext>`. Si ya existe, no la vuelve a bajar. */
export async function descargarImagen(url, dir, base) {
  const existente = await buscarExistente(dir, base);
  if (existente) return existente;
  try {
    const res = await fetch(urlOptimizada(url), { headers: { 'user-agent': UA, accept: 'image/avif,image/webp,image/png,image/jpeg,*/*' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const tipo = (res.headers.get('content-type') || '').split(';')[0].trim();
    const ext = EXTENSIONES[tipo] || path.extname(new URL(url).pathname).slice(1) || 'jpg';
    const nombre = `${base}.${ext}`;
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, nombre), Buffer.from(await res.arrayBuffer()));
    return nombre;
  } catch (e) {
    console.warn(`  ⚠ No se pudo descargar ${url.slice(0, 90)}… (${e.message}). Se deja enlazada.`);
    return null;
  }
}

/** Sustituye en el Markdown las imágenes remotas por copias locales. */
async function localizarImagenes(markdown, dir) {
  const remotas = [...new Set([...markdown.matchAll(/!\[[^\]]*\]\((https?:\/\/[^)\s]+)(?:\s+"[^"]*")?\)/g)].map((m) => m[1]))];
  const usadas = new Set();
  for (const url of remotas) {
    const nombre = await descargarImagen(url, dir, `img-${hash(url)}`);
    if (nombre) {
      usadas.add(nombre);
      markdown = markdown.split(`(${url}`).join(`(./${nombre}`);
    }
  }
  for (const m of markdown.matchAll(/!\[[^\]]*\]\(\.\/([^)\s]+)/g)) usadas.add(m[1]);
  return { markdown, usadas };
}

// ---------------------------------------------------------------------------
// Frontmatter
// ---------------------------------------------------------------------------

const yaml = (v) => JSON.stringify(v);

function componerFrontmatter(d) {
  const lineas = ['---', `titulo: ${yaml(d.titulo)}`];
  if (d.emoji) lineas.push(`emoji: ${yaml(d.emoji)}`);
  if (d.subtitulo) lineas.push(`subtitulo: ${yaml(d.subtitulo)}`);
  lineas.push(`fecha: ${d.fecha.toISOString()}`);
  lineas.push(`urlSubstack: ${yaml(d.urlSubstack)}`);
  if (d.portada) lineas.push(`portada: ${yaml(d.portada)}`);
  else if (d.portadaUrl) lineas.push(`portadaUrl: ${yaml(d.portadaUrl)}`);
  if (d.soloSuscriptores) lineas.push('soloSuscriptores: true');
  lineas.push('---', '');
  return lineas.join('\n');
}

function leerFrontmatter(texto) {
  const m = texto.match(/^---\n([\s\S]*?)\n---/);
  return m ? m[1] : '';
}

// ---------------------------------------------------------------------------
// Escritura de una edición
// ---------------------------------------------------------------------------

/**
 * @param {object} e
 * @param {string} e.slug
 * @param {string} e.tituloOriginal   Título tal cual viene de Substack (con emoji)
 * @param {string} [e.subtitulo]
 * @param {Date}   e.fecha
 * @param {string} e.urlSubstack
 * @param {string} [e.portadaUrl]
 * @param {string} e.html             Cuerpo de la edición en HTML de Substack
 * @param {object} [opciones]
 * @param {boolean} [opciones.descargar=true]  Descargar imágenes (false si no hay red)
 * @returns {Promise<'nueva'|'actualizada'|'sin cambios'|'bloqueada'>}
 */
export async function escribirEdicion(e, { descargar = true } = {}) {
  const dir = path.join(DIR_EDICIONES, e.slug);
  const fichero = path.join(dir, 'index.md');
  const anterior = existsSync(fichero) ? await readFile(fichero, 'utf8') : null;

  // Si editas una edición a mano en la web y no quieres que Substack la pise,
  // añade "bloqueada: true" a su frontmatter.
  if (anterior && /^bloqueada:\s*true\s*$/m.test(leerFrontmatter(anterior))) return 'bloqueada';

  const { emoji, titulo } = separarEmoji(e.tituloOriginal);
  const { html, soloSuscriptores } = limpiarHtml(e.html);
  let markdown = htmlAMarkdown(html);
  let usadas = new Set();
  let portada;

  if (descargar) {
    ({ markdown, usadas } = await localizarImagenes(markdown, dir));
    if (e.portadaUrl) {
      portada = await descargarImagen(e.portadaUrl, dir, 'portada');
      if (portada) {
        usadas.add(portada);
        portada = `./${portada}`;
      }
    }
  } else if (anterior) {
    // Sin red: conserva lo que ya estuviera descargado.
    const previa = leerFrontmatter(anterior).match(/^portada:\s*"(.+)"$/m);
    if (previa) portada = previa[1];
  }

  const contenido =
    componerFrontmatter({
      titulo,
      emoji,
      subtitulo: decodificar(e.subtitulo)?.replace(/\s+/g, ' ').trim() || undefined,
      fecha: e.fecha,
      urlSubstack: e.urlSubstack,
      portada,
      portadaUrl: portada ? undefined : e.portadaUrl,
      soloSuscriptores,
    }) +
    markdown +
    '\n';

  if (contenido === anterior) return 'sin cambios';

  await mkdir(dir, { recursive: true });
  await writeFile(fichero, contenido);

  // Borra imágenes que ya no se usan (por ejemplo, si cambiaste una en Substack).
  if (descargar) {
    for (const f of await readdir(dir)) {
      if (f !== 'index.md' && /^(img-|portada\.)/.test(f) && !usadas.has(f)) await unlink(path.join(dir, f));
    }
  }
  return anterior ? 'actualizada' : 'nueva';
}

/**
 * Recorre todas las ediciones y descarga las imágenes que sigan enlazadas
 * a Substack (por ejemplo, tras importar el histórico sin conexión).
 */
export async function localizarPendientes() {
  if (!existsSync(DIR_EDICIONES)) return 0;
  let cambiadas = 0;
  for (const slug of await readdir(DIR_EDICIONES)) {
    const dir = path.join(DIR_EDICIONES, slug);
    const fichero = path.join(dir, 'index.md');
    if (!existsSync(fichero)) continue;
    const original = await readFile(fichero, 'utf8');
    let texto = original;
    const fm = leerFrontmatter(texto);
    if (/^bloqueada:\s*true\s*$/m.test(fm)) continue;

    const cuerpo = texto.slice(fm.length + 8);
    const { markdown } = await localizarImagenes(cuerpo, dir);
    texto = texto.slice(0, fm.length + 8) + markdown;

    const remota = fm.match(/^portadaUrl:\s*"(.+)"$/m);
    const sinNinguna = !remota && !/^portada:/m.test(fm) && !/^sinPortada:/m.test(fm);
    if (sinNinguna) {
      // Ediciones importadas del histórico: la exportación no trae portada; la pedimos a Substack.
      try {
        const res = await fetch(`${PUBLICACION}/api/v1/posts/${encodeURIComponent(slug)}`, { headers: { 'user-agent': UA } });
        if (res.ok) {
          const url = (await res.json()).cover_image;
          const nombre = url ? await descargarImagen(url, dir, 'portada') : null;
          texto = texto.replace(/\n---\n/, nombre ? `\nportada: "./${nombre}"\n---\n` : '\nsinPortada: true\n---\n');
        }
      } catch {
        /* sin conexión: se intentará en la próxima ejecución */
      }
    }
    if (remota) {
      const nombre = await descargarImagen(remota[1], dir, 'portada');
      if (nombre) texto = texto.replace(remota[0], `portada: "./${nombre}"`);
    }
    if (texto !== original) {
      await writeFile(fichero, texto);
      cambiadas++;
    }
  }
  return cambiadas;
}
