// Prueba de la sincronización y de la importación con datos de ejemplo (sin tocar Substack).
// Uso: npm run probar
import { createServer } from 'node:http';
import { readFile, mkdtemp, readdir } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';

const raiz = path.resolve('test/fixture');
const servidor = createServer(async (req, res) => {
  try {
    res.end(await readFile(path.join(raiz, decodeURIComponent(req.url))));
  } catch {
    res.statusCode = 404;
    res.end();
  }
}).listen(8765);

const destino = await mkdtemp(path.join(tmpdir(), 'ediciones-'));
const env = { ...process.env, EDICIONES_DIR: destino, SUBSTACK_FEED: 'http://localhost:8765/feed.xml', NO_PROXY: 'localhost', no_proxy: 'localhost' };
// Asíncrono a propósito: el servidor de pruebas vive en este mismo proceso.
const correr = async (args) => (await promisify(execFile)('node', args, { env, encoding: 'utf8' })).stdout;

try {
  console.log(await correr(['scripts/sync.mjs']));
  const md = await readFile(path.join(destino, 'edicion-de-prueba', 'index.md'), 'utf8');
  assert.match(md, /^titulo: "Edición de prueba"$/m, 'separa el emoji del título');
  assert.match(md, /^emoji: "👨🏻‍🍳"$/m);
  assert.match(md, /^portada: "\.\/portada\.png"$/m, 'descarga la portada');
  assert.match(md, /\(\/ediciones\/la-empresa-jeta\/\)/, 'reescribe enlaces a otras ediciones');
  assert.doesNotMatch(md, /utm_/, 'quita parámetros de seguimiento');
  assert.doesNotMatch(md, /Subscribe|Suscríbete gratis/, 'quita los bloques de suscripción');
  assert.match(md, /!\[Un cuadro amarillo\]\(\.\/img-[0-9a-f]+\.png\)/, 'descarga las imágenes del texto');
  assert.match(md, /\[\^1\]: Una nota al pie\./, 'convierte las notas al pie');
  assert.match(md, /\[Visita el PMI\]\(https:\/\/www\.pmi\.org\/\)/, 'conserva los botones que no son de suscripción');

  const gallina = await readFile(path.join(destino, 'eres-gallina-o-cerdo', 'index.md'), 'utf8');
  assert.match(gallina, /^subtitulo: "El desayuno del compromiso ¿Sí o no\?"$/m, 'traduce las entidades HTML del subtítulo');

  const segunda = await correr(['scripts/sync.mjs']);
  assert.match(segunda, /0 nuevas, 0 actualizadas, 2 sin cambios/, 'una segunda pasada no cambia nada');

  console.log(await correr(['scripts/importar-exportacion.mjs', 'test/fixture/export', '--sin-red']));
  const historico = await readFile(path.join(destino, 'viva-san-fermin', 'index.md'), 'utf8');
  assert.match(historico, /^titulo: "Viva San Fermín"$/m, 'importa el histórico');
  assert.ok(!(await readdir(destino)).includes('borrador-sin-publicar'), 'ignora los borradores');

  console.log('✔ Todo correcto');
} finally {
  servidor.close();
}
