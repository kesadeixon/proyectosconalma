# proyectosconalma.es

Web personal de José Antonio Quesada y archivo completo de **Proyectos con Alma y Tecnología**.

Escribes en Substack como siempre. Cada viernes a las 9:15, tu Mac descarga el RSS de la newsletter en `~/proyectosconalma-feed/substack.xml` con una tarea de macOS; a las 9:40, la tarea programada de Claude «Feed de PAT a la web» lo recoge y lo sube a este repositorio como `feed/substack.xml`. Substack no deja leer el feed desde los servidores de GitHub; desde una conexión doméstica, sí. Al llegar ese fichero, GitHub convierte las ediciones nuevas o corregidas en Markdown, con sus imágenes, las guarda aquí y vuelve a publicar la web.

```
Substack (/feed) ──► tu Mac (viernes 9:15) ──► Claude (9:40) ──► feed/substack.xml ──► GitHub Actions ──► src/content/ediciones/ ──► GitHub Pages ──► proyectosconalma.es
```

## Puesta en marcha (una sola vez)

### 1. Subir el proyecto a GitHub

1. Crea un repositorio **público** en tu cuenta (por ejemplo `kesadeixon/proyectosconalma`). GitHub Pages es gratis con repositorios públicos; para uno privado necesitas GitHub Pro.
2. Sube esta carpeta tal cual, incluida la carpeta oculta `.github/`. Lo más cómodo es GitHub Desktop o, desde la terminal:
   ```bash
   git init && git add . && git commit -m "Primera versión"
   git branch -M main
   git remote add origin https://github.com/kesadeixon/proyectosconalma.git
   git push -u origin main
   ```

### 2. Activar la publicación

En el repositorio, dentro de **Settings**:

- **Pages → Build and deployment → Source:** elige *GitHub Actions*.
- **Actions → General → Workflow permissions:** marca *Read and write permissions* y guarda.

La web se publica sola en cuanto llega la primera copia del feed a `feed/substack.xml`, o si pulsas **Run workflow** en *Actions → Sincronizar y publicar*. Hasta que hagas el paso 3, la dirección provisional `https://kesadeixon.github.io/proyectosconalma/` se verá sin estilos: es normal, la web está preparada para vivir en la raíz de tu dominio.

### 3. Conectar proyectosconalma.es

En el panel de tu registrador de dominios, en la zona DNS de `proyectosconalma.es`:

| Tipo  | Nombre | Valor                    |
|-------|--------|--------------------------|
| A     | @      | 185.199.108.153          |
| A     | @      | 185.199.109.153          |
| A     | @      | 185.199.110.153          |
| A     | @      | 185.199.111.153          |
| AAAA  | @      | 2606:50c0:8000::153      |
| AAAA  | @      | 2606:50c0:8001::153      |
| AAAA  | @      | 2606:50c0:8002::153      |
| AAAA  | @      | 2606:50c0:8003::153      |
| CNAME | www    | kesadeixon.github.io     |

Borra antes cualquier otro registro A, AAAA o CNAME que tuvieran `@` o `www` (los de "aparcamiento" del registrador). Luego, en **Settings → Pages → Custom domain**, escribe `proyectosconalma.es`, guarda y, cuando GitHub lo valide (puede tardar desde minutos hasta unas horas), marca **Enforce HTTPS**.

Recomendado: verifica el dominio en tu perfil de GitHub (**Settings → Pages → Add a domain**) para que nadie más pueda usarlo en GitHub Pages.

### 4. Cargar el histórico completo

El RSS de Substack solo trae las últimas ~20 ediciones. Las anteriores se cargan una vez desde la exportación:

1. En Substack: **Settings → Import/Export → Export → Create new export** y descarga el `.zip`.
2. Con Node 22 instalado, en esta carpeta:
   ```bash
   npm install
   npm run importar -- ruta/al/export.zip
   ```
3. Sube los cambios (`git add src/content/ediciones && git commit -m "Histórico" && git push`).

⚠️ **Ese zip contiene tu lista de suscriptores.** No lo subas nunca al repositorio (el `.gitignore` ya bloquea los `.zip`). El importador solo lee `posts.csv` y la carpeta `posts/`.

El importador no toca las ediciones que ya están en la web (añade `--sobrescribir` si quieres rehacerlas). Si no tienes Node a mano, puedes pasarle el zip a Claude para que lo convierta. Si la conversión se hace sin conexión (`--sin-red`), las imágenes y portadas quedan enlazadas a Substack, y la siguiente sincronización las descarga.

## Día a día

- **Publicas en Substack.** El viernes por la mañana, la edición llega sola a la web. Tu Mac tiene que estar encendido y con la app de escritorio de Claude abierta a esa hora (si está dormido a las 9:15, la descarga se hace al despertarlo). Si no lo estaba, pídele a Claude que repita la tarea, o actualiza a mano: abre el feed en el navegador, guárdalo como `substack.xml` y súbelo a la carpeta `feed/` del repositorio (*Add file → Upload files*).
- **Corriges una errata en Substack.** Se recoge en la siguiente copia semanal, mientras la edición siga entre las ~20 últimas del RSS. Para ediciones más antiguas, edita su `index.md` aquí o vuelve a importar una exportación nueva.
- **Quieres retocar una edición solo en la web.** Edita su `src/content/ediciones/<slug>/index.md` y añade `bloqueada: true` a su cabecera para que Substack no la pise.
- **Si algo falla** (un feed incompleto, un cambio de formato…), la ejecución sale en rojo en *Actions* y GitHub te avisa por correo. La web sigue publicada con lo último que funcionó.

### La descarga semanal en tu Mac

Es un agente de macOS en `~/Library/LaunchAgents/es.proyectosconalma.feed.plist`. Para probarla a mano: `launchctl kickstart gui/$(id -u)/es.proyectosconalma.feed`. Para quitarla:

```bash
launchctl bootout gui/$(id -u)/es.proyectosconalma.feed && rm ~/Library/LaunchAgents/es.proyectosconalma.feed.plist
```

## Ajustes

Todo en `src/config.ts`:

- `linkedin` y `email`: si los rellenas, aparecen en el pie.
- `CANONICA_POR_DEFECTO`: qué versión de cada edición debe mostrar Google.
  - `'substack'` (por defecto): Substack es la original y esta web su archivo. Sin riesgo de contenido duplicado.
  - `'propia'`: esta web es la original. Tiene sentido cuando la web tenga vida propia. Ten en cuenta que Substack no deja indicar lo contrario en su lado.
  - Se puede decidir edición a edición con `canonica: propia` en su cabecera.

El texto de **Sobre mí** (`src/pages/sobre-mi.astro`) es un borrador: ajústalo a tu gusto.

La página **Reparto** (`/reparto/`) sale de `src/data/reparto.ts`: cada personaje tiene su lema, sus papeles (con la carpeta de la edición) y, si quieres, un retrato tomado de las imágenes de esa edición. Para añadir uno, copia una ficha. Quien no tiene una ilustración original en su edición lleva un retrato dibujado en cómic (`src/assets/reparto/`, generados con `scripts/retratos/comic.py`). Si escribes mal el nombre de una edición o de una imagen, la web no se publica y el error te dice cuál es.

La **Caja de herramientas** (`/herramientas/`) sale de `src/data/herramientas.ts`: cada herramienta tiene su cajón, para qué sirve, cuándo sacarla, «ojo con…», una frase opcional de la edición y las ediciones donde sale. Cada ficha tiene su enlace directo, por ejemplo `proyectosconalma.es/herramientas/#cynefin`.

**Fauna de proyecto** (`/fauna/`) es el álbum de cromos que se regala a quien se suscribe: se enlaza desde el correo de bienvenida de Substack y no sale en el menú. Sale de `src/data/fauna.ts`: cuatro colecciones de tres cromos y un cromo brillante, cada uno con su edición, retrato, hábitat, frase típica, daño, cómo lidiar con él y rareza. Cada cromo tiene enlace directo, por ejemplo `proyectosconalma.es/fauna/#fermin`. El botón «Me lo he cruzado» se guarda solo en el navegador de cada visitante.

La página **Libros** (`/libros/`) sale de `src/data/libros.ts`: los de cabecera (con por qué los recomiendo) y los citados de gestión y clásicos. Los enlaces de compra son búsquedas en Amazon; si tienes código de afiliado, ponlo en `amazonAfiliado` dentro de `src/config.ts` y se añade solo.

La **analítica** es de [Umami](https://cloud.umami.is): el identificador está en `umami` dentro de `src/config.ts` (vacío, la web no carga nada). Solo cuenta en `proyectosconalma.es`, así que tus pruebas en local no ensucian los datos. Además de las visitas registra estos eventos: *Suscribirme* (con el `lugar`: cabecera, portada o bloque), *Ir a Substack*, *LinkedIn*, *Email* y *Libro en Amazon* (con el título). Se ven en el panel de Umami, en *Events*. La página `/privacidad/` explica todo esto; si cambias de herramienta, actualízala.

El **logo** son dos piezas: el corazón (`src/components/LogoCorazon.astro`, en la cabecera y en `public/favicon.svg`) y el rótulo (`src/components/LogoRotulo.astro`, en el pie). `public/compartir.png` es la imagen que sale al compartir las páginas que no tienen portada propia.

## Estructura

```
src/
  config.ts                  Ajustes de la web
  content.config.ts          Campos de cada edición
  content/ediciones/<slug>/  Una carpeta por edición: index.md + imágenes
  pages/                     Portada, archivo, edición, sobre mí, RSS, 404
  components/                Planificación (Gantt), lista de ediciones, suscripción, logos…
  styles/global.css          Colores, tipografía y piezas comunes
scripts/
  sync.mjs                   RSS de Substack → ediciones
  importar-exportacion.mjs   Zip de exportación → ediciones (histórico)
  lib/edicion.mjs            Limpieza del HTML de Substack, Markdown e imágenes
.github/workflows/publicar.yml   El automatismo
test/                        Prueba con datos de ejemplo (npm run probar)
```

Cada edición es un Markdown con cabecera:

```yaml
---
titulo: "La empresa jeta"
emoji: "🫪"
subtitulo: "Oportunismo con VPN"
fecha: 2026-11-27T07:02:28.000Z
urlSubstack: "https://proyectosconalmaytecnologia.substack.com/p/la-empresa-jeta"
portada: "./portada.png"
# Opcionales: temas: [liderazgo, equipos] · canonica: propia · bloqueada: true · borrador: true
---
```

Así el material queda en un formato abierto y portable, listo para agruparlo por temas o series, o reutilizarlo en lo que venga después.

## En tu ordenador

```bash
npm install
npm run sync      # convierte feed/substack.xml (o el feed público) en ediciones
npm run dev       # web en http://localhost:4321
npm run build     # genera la web en dist/
npm run probar    # prueba la conversión con datos de ejemplo
```

Hecho con [Astro](https://astro.build). Tipografías Archivo y Literata, servidas desde la propia web (sin llamadas a Google Fonts).
