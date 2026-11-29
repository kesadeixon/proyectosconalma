"""Genera los retratos en estilo cómic del Reparto (SVG, 400x400). Uso: python3 scripts/retratos/comic.py src/assets/reparto"""
import os, sys

INK = '#16324a'
OUT = sys.argv[1] if len(sys.argv) > 1 else 'out'
os.makedirs(OUT, exist_ok=True)
FONT = "'Archivo Variable', 'Archivo', 'Arial Narrow', sans-serif"


def fondo(id, color, punto, rayas=False, llamas=False):
    s = f'''<defs>
  <pattern id="{id}-p" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <circle cx="6.5" cy="6.5" r="3" fill="{punto}"/>
  </pattern>
  <clipPath id="{id}-c"><rect width="400" height="400"/></clipPath>
</defs>
<rect width="400" height="400" fill="{color}"/>
<rect width="400" height="400" fill="url(#{id}-p)" opacity=".5"/>'''
    if rayas:  # líneas de velocidad
        s += '<g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8">' + ''.join(
            f'<line x1="{x}" y1="{y}" x2="{x + l}" y2="{y}"/>'
            for x, y, l in [(10, 150, 60), (20, 200, 90), (5, 250, 70), (30, 300, 50), (300, 170, 80), (320, 230, 60), (290, 330, 90)]
        ) + '</g>'
    if llamas:
        s += f'''<g stroke="{INK}" stroke-width="5" stroke-linejoin="round">
  <path d="M0 400 L0 300 Q20 330 35 290 Q50 320 60 270 Q80 310 95 285 Q110 330 120 400 Z" fill="#f07b2b"/>
  <path d="M10 400 Q20 350 35 330 Q48 360 60 320 Q75 360 90 400 Z" fill="#f5d90a"/>
  <path d="M280 400 Q290 330 305 300 Q320 335 335 280 Q350 330 365 300 Q380 340 400 290 L400 400 Z" fill="#f07b2b"/>
  <path d="M300 400 Q312 350 325 335 Q340 365 352 330 Q368 365 385 400 Z" fill="#f5d90a"/>
</g>'''
    return s


def bocadillo(texto, lado='der', ancho=190, tam=27):
    # Rectángulo redondeado con cola hacia la cara.
    if lado == 'der':
        x, cola = 400 - 16 - ancho, f'l-26 34 l4 -34'
        tx = x + ancho / 2
        d = f'M{x + 18} 18 h{ancho - 36} a18 18 0 0 1 18 18 v36 a18 18 0 0 1 -18 18 h{-(ancho - 70)} {cola} h-26 a18 18 0 0 1 -18 -18 v-36 a18 18 0 0 1 18 -18 z'
    else:
        x = 16
        tx = x + ancho / 2
        d = f'M{x + 18} 18 h{ancho - 36} a18 18 0 0 1 18 18 v36 a18 18 0 0 1 -18 18 h-26 l4 34 l-26 -34 h{-(ancho - 70)} a18 18 0 0 1 -18 -18 v-36 a18 18 0 0 1 18 -18 z'
    return f'''<path d="{d}" fill="#fff" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
<text x="{tx}" y="64" text-anchor="middle" font-family="{FONT}" font-weight="800" font-size="{tam}" fill="{INK}" style="font-stretch:72%" textLength="{ancho - 34}" lengthAdjust="spacingAndGlyphs">{texto}</text>'''


def cabeza(piel, cy=200):
    return f'''<ellipse cx="128" cy="{cy + 8}" rx="11" ry="17" fill="{piel}"/>
<ellipse cx="272" cy="{cy + 8}" rx="11" ry="17" fill="{piel}"/>
<ellipse cx="200" cy="{cy}" rx="70" ry="82" fill="{piel}"/>'''


def ojos(cy=192, mirada=(0, 0), gafas=None, cejas='normal', abiertos=1.0):
    mx, my = mirada
    ry = 15 * abiertos
    s = f'''<ellipse cx="173" cy="{cy}" rx="13" ry="{ry}" fill="#fff"/>
<ellipse cx="227" cy="{cy}" rx="13" ry="{ry}" fill="#fff"/>
<circle cx="{173 + mx}" cy="{cy + my}" r="6" fill="{INK}" stroke="none"/>
<circle cx="{227 + mx}" cy="{cy + my}" r="6" fill="{INK}" stroke="none"/>'''
    c = {
        'normal': (f'M155 {cy - 26} Q172 {cy - 34} 188 {cy - 26}', f'M212 {cy - 26} Q228 {cy - 34} 245 {cy - 26}'),
        'ceja': (f'M155 {cy - 24} Q172 {cy - 28} 188 {cy - 24}', f'M212 {cy - 30} Q230 {cy - 44} 247 {cy - 34}'),
        'firme': (f'M154 {cy - 32} L188 {cy - 22}', f'M212 {cy - 22} L246 {cy - 32}'),
        'panico': (f'M156 {cy - 24} Q170 {cy - 40} 188 {cy - 34}', f'M212 {cy - 34} Q230 {cy - 40} 244 {cy - 24}'),
        'tranquilo': (f'M155 {cy - 26} L188 {cy - 28}', f'M212 {cy - 28} L245 {cy - 26}'),
    }[cejas]
    s += f'<path d="{c[0]}" fill="none" stroke-width="7"/><path d="{c[1]}" fill="none" stroke-width="7"/>'
    if gafas:
        s += f'''<rect x="150" y="{cy - 19}" width="46" height="38" rx="10" fill="none" stroke-width="5"/>
<rect x="204" y="{cy - 19}" width="46" height="38" rx="10" fill="none" stroke-width="5"/>
<path d="M196 {cy} h8" stroke-width="5"/>'''
    return s


def nariz(cy=210):
    return f'<path d="M200 {cy - 8} q-10 20 2 24" fill="none" stroke-width="5"/>'


def boca(tipo, cy=245):
    return {
        'sonrisa': f'<path d="M170 {cy - 6} Q200 {cy + 24} 230 {cy - 6} Z" fill="#fff"/><path d="M178 {cy + 4} Q200 {cy + 14} 222 {cy + 4}" fill="none" stroke-width="3"/>',
        'chulo': f'<path d="M178 {cy} Q206 {cy + 6} 226 {cy - 10}" fill="none"/>',
        'firme': f'<path d="M180 {cy} L220 {cy - 2}" fill="none"/>',
        'medio': f'<path d="M180 {cy - 2} Q205 {cy + 10} 222 {cy - 6}" fill="none"/>',
        'grito': f'<ellipse cx="200" cy="{cy + 2}" rx="17" ry="13" fill="#7a1f1f"/><path d="M188 {cy - 6} h24" stroke="#fff" stroke-width="4"/>',
    }[tipo]


def mofletes(cy=225):
    return f'<circle cx="160" cy="{cy}" r="10" fill="#f29a8a" opacity=".55" stroke="none"/><circle cx="240" cy="{cy}" r="10" fill="#f29a8a" opacity=".55" stroke="none"/>'


def svg(id, nombre, cuerpo):
    s = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="{nombre}, ilustración en estilo cómic">
<g clip-path="url(#{id}-c)">
{cuerpo}
</g>
</svg>
'''
    open(os.path.join(OUT, f'{id}.svg'), 'w').write(s)


TRAZO = f'stroke="{INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"'

# ---------------------------------------------------------------- Toñi
piel = '#f0bf98'
svg('toni', 'Toñi', fondo('toni', '#f5d90a', '#c7a600') + f'''
<g {TRAZO}>
  <path d="M55 400 C62 325 120 292 200 288 C280 292 338 325 345 400 Z" fill="#fff"/>
  <path d="M150 300 L163 365 M250 300 L237 365" fill="none"/>
  <path d="M128 362 L272 362 L282 400 L118 400 Z" fill="{INK}"/>
  <path d="M176 252 L176 294 Q200 308 224 294 L224 252" fill="{piel}"/>
  <circle cx="200" cy="96" r="36" fill="#3b2418"/>
  <g transform="rotate(-25 200 96)"><rect x="136" y="90" width="118" height="12" fill="#f07b2b"/><path d="M254 90 l16 6 l-16 6 z" fill="{piel}"/></g>
  {cabeza(piel)}
  <path d="M130 195 C124 128 160 112 200 112 C240 112 276 128 270 195 C258 156 232 140 200 140 C168 140 142 156 130 195 Z" fill="#3b2418"/>
  <circle cx="128" cy="232" r="7" fill="#f07b2b"/><circle cx="272" cy="232" r="7" fill="#f07b2b"/>
  {ojos(cejas='normal', mirada=(2, 0))}
  {nariz()}
  {boca('sonrisa')}
  <g transform="rotate(-10 310 330)"><rect x="276" y="282" width="78" height="96" fill="#fff"/><path d="M288 304 h54 M288 322 h54 M288 340 h36" fill="none" stroke-width="4"/></g>
  <ellipse cx="282" cy="356" rx="20" ry="16" fill="{piel}"/>
</g>
{mofletes()}
{bocadillo('¡Marchando!', 'izq', 175)}''')

# ---------------------------------------------------------------- El cuñado
piel = '#e8b08a'
svg('cunado', 'El cuñado', fondo('cunado', '#9fd6cf', '#5fa8a0') + f'''
<g {TRAZO}>
  <path d="M50 400 C60 322 118 292 200 288 C282 292 340 322 350 400 Z" fill="#e2463f"/>
  <path d="M168 292 L200 330 L232 292 L222 284 L200 304 L178 284 Z" fill="#fff"/>
  <path d="M176 252 L176 292 Q200 304 224 292 L224 252" fill="{piel}"/>
  {cabeza(piel)}
  <path d="M130 200 C128 168 136 150 146 142 C150 168 150 182 146 214 Z" fill="#7a5a3a"/>
  <path d="M270 200 C272 168 264 150 254 142 C250 168 250 182 254 214 Z" fill="#7a5a3a"/>
  <rect x="146" y="118" width="108" height="26" rx="12" fill="{INK}"/>
  <rect x="150" y="122" width="44" height="18" rx="8" fill="#3c6e8f" stroke-width="3"/><rect x="206" y="122" width="44" height="18" rx="8" fill="#3c6e8f" stroke-width="3"/>
  {ojos(cejas='ceja', mirada=(4, 2), abiertos=0.8)}
  {nariz()}
  <path d="M168 232 Q184 222 200 230 Q216 222 232 232 Q220 246 200 238 Q180 246 168 232 Z" fill="#7a5a3a"/>
  {boca('chulo', 254)}
  <ellipse cx="300" cy="300" rx="20" ry="24" fill="{piel}"/>
  <path d="M296 278 L296 236" stroke-width="16" stroke="{piel}"/><path d="M296 278 L296 236" fill="none" stroke-width="0"/>
  <path d="M286 280 Q286 232 296 230 Q306 232 306 280" fill="{piel}"/>
  <rect x="70" y="300" width="64" height="100" rx="10" fill="{INK}"/>
  <rect x="78" y="310" width="48" height="74" rx="4" fill="#fff" stroke-width="3"/>
  <path d="M86 324 h30 a6 6 0 0 1 6 6 v8 a6 6 0 0 1 -6 6 h-22 l-8 7 v-7 a6 6 0 0 1 -6 -6 v-8 a6 6 0 0 1 6 -6 z" fill="#9fd6cf" stroke-width="3"/>
  <path d="M88 362 h28 M88 372 h20" stroke-width="3"/>
</g>
{bocadillo('Me lo ha dicho ChatGPT', 'der', 250, 24)}''')

# ---------------------------------------------------------------- Marta
piel = '#f2c9a6'
svg('marta', 'Marta', fondo('marta', '#f6a9b8', '#d9708a') + f'''
<g {TRAZO}>
  <path d="M55 400 C62 324 120 292 200 288 C280 292 338 324 345 400 Z" fill="{INK}"/>
  <path d="M170 292 L200 360 L230 292 Z" fill="#fff"/>
  <path d="M176 252 L176 294 Q200 306 224 294 L224 252" fill="{piel}"/>
  <path d="M120 250 C108 150 140 108 200 108 C260 108 292 150 280 250 L262 250 C262 200 250 160 200 158 C150 160 138 200 138 250 Z" fill="#8a3b22"/>
  {cabeza(piel)}
  <path d="M130 196 C128 140 160 116 200 116 C246 116 274 144 270 196 C254 168 236 150 196 152 C176 166 156 178 130 196 Z" fill="#8a3b22"/>
  {ojos(cejas='firme', gafas=True)}
  {nariz()}
  {boca('firme')}
  <g transform="rotate(-8 290 330)">
    <rect x="236" y="282" width="128" height="96" fill="#f5d90a"/>
    <path d="M236 282 l24 -14 h40 l10 14" fill="#f5d90a"/>
    <g transform="rotate(-12 300 330)"><rect x="256" y="312" width="92" height="32" fill="#fff" stroke="#c62828" stroke-width="4"/>
    <text x="302" y="336" text-anchor="middle" font-family="{FONT}" font-weight="800" font-size="20" fill="#c62828" stroke="none" style="font-stretch:75%" textLength="76" lengthAdjust="spacingAndGlyphs">URGENTE</text></g>
  </g>
  <ellipse cx="238" cy="352" rx="18" ry="16" fill="{piel}"/>
</g>
{bocadillo('¡Lo necesito para ayer!', 'izq', 240, 24)}''')

# ---------------------------------------------------------------- Carlos
piel = '#d9a27c'
svg('carlos', 'Carlos', fondo('carlos', '#2c4f6b', '#16324a') + f'''
<g {TRAZO}>
  <path d="M48 400 C56 318 116 286 200 282 C284 286 344 318 352 400 Z" fill="#5b5f66"/>
  <path d="M150 292 Q200 330 250 292" fill="none"/>
  <path d="M176 250 L176 290 Q200 302 224 290 L224 250" fill="{piel}"/>
  <path d="M120 260 Q112 300 150 300 M280 260 Q288 300 250 300" fill="none" stroke-width="8"/>
  <rect x="104" y="246" width="30" height="40" rx="12" fill="#e2463f"/><rect x="266" y="246" width="30" height="40" rx="12" fill="#e2463f"/>
  {cabeza(piel)}
  <path d="M128 190 C120 118 160 104 196 110 C210 92 236 100 244 112 C262 108 284 130 272 190 C266 160 256 146 246 142 L236 160 L224 140 L206 162 L196 140 L176 158 L170 140 C150 150 136 166 128 190 Z" fill="#2b1d14"/>
  {ojos(cejas='ceja', mirada=(-4, 3), abiertos=0.75)}
  {nariz()}
  <path d="M150 238 Q160 278 200 282 Q240 278 250 238" fill="none" stroke-width="3" stroke-dasharray="2 7"/>
  {boca('chulo', 250)}
  <path d="M90 400 L120 318 L290 318 L320 400 Z" fill="#c9cfd4"/>
  <rect x="122" y="322" width="166" height="70" fill="{INK}" stroke-width="4"/>
  <path d="M134 338 h40 M142 352 h70 M142 366 h50 M134 380 h30" stroke="#9fd6cf" stroke-width="5"/>
  <path d="M220 338 h46" stroke="#f5d90a" stroke-width="5"/>
</g>
{bocadillo('Esto lo reescribo yo', 'der', 230, 25)}''')

# ---------------------------------------------------------------- El Señor Lobo
piel = '#efc29e'
svg('senor-lobo', 'El Señor Lobo', fondo('senor-lobo', '#f5d90a', '#d9a800', llamas=True) + f'''
<g {TRAZO}>
  <path d="M55 400 C62 322 120 290 200 286 C280 290 338 322 345 400 Z" fill="#2b2b33"/>
  <path d="M168 290 L200 400 L232 290 Z" fill="#fff"/>
  <path d="M192 296 L208 296 L214 360 L200 380 L186 360 Z" fill="#c62828"/>
  <path d="M176 252 L176 292 Q200 304 224 292 L224 252" fill="{piel}"/>
  {cabeza(piel)}
  <path d="M130 198 C122 132 160 110 206 112 C252 114 278 140 270 198 C262 162 240 144 200 146 C206 136 222 130 236 132 C210 124 180 128 166 146 C150 156 136 172 130 198 Z" fill="#c9ccd1"/>
  {ojos(cejas='tranquilo', mirada=(0, 1), abiertos=0.7)}
  {nariz()}
  {boca('medio')}
  <rect x="246" y="250" width="56" height="140" rx="22" fill="#c62828"/>
  <path d="M258 250 v-18 h32 v18" fill="#2b2b33"/>
  <path d="M290 238 q40 -6 52 -36" fill="none" stroke-width="8"/>
  <path d="M338 194 l14 -10 l4 16 z" fill="#2b2b33"/>
  <rect x="256" y="296" width="36" height="40" fill="#fff" stroke-width="3"/>
  <ellipse cx="248" cy="320" rx="18" ry="20" fill="{piel}"/>
</g>
{bocadillo('Ya lo apago yo', 'izq', 190, 27)}''')

# ---------------------------------------------------------------- El Corre-ve-y-dile
piel = '#f0bf98'
svg('corre-ve-y-dile', 'El Corre-ve-y-dile', fondo('corre-ve-y-dile', '#8ec5ea', '#4f93c4', rayas=True) + f'''
<g transform="rotate(-8 200 260)">
<g {TRAZO}>
  <path d="M55 420 C62 330 120 296 200 292 C280 296 338 330 345 420 Z" fill="#f07b2b"/>
  <path d="M170 296 L200 330 L230 296" fill="#fff"/>
  <path d="M176 254 L176 296 Q200 308 224 296 L224 254" fill="{piel}"/>
  {cabeza(piel)}
  <path d="M130 196 C124 130 162 112 200 112 C240 112 276 130 270 196 C262 170 250 156 232 150 L220 166 L210 146 L196 168 L186 146 L170 164 C150 166 136 178 130 196 Z" fill="#e3b33a"/>
  {ojos(cejas='panico', mirada=(-3, -2))}
  {nariz()}
  {boca('grito', 248)}
  <path d="M282 168 q10 18 0 26 q-10 -8 0 -26 z" fill="#bfe6ff" stroke-width="3"/>
  <path d="M296 204 q8 14 0 20 q-8 -6 0 -20 z" fill="#bfe6ff" stroke-width="3"/>
  <rect x="284" y="214" width="34" height="62" rx="8" fill="{INK}"/>
  <ellipse cx="300" cy="284" rx="18" ry="16" fill="{piel}"/>
  <path d="M286 296 Q300 340 330 360" fill="none" stroke-width="22" stroke="#f07b2b"/>
  <path d="M286 296 Q300 340 330 360" fill="none" stroke-width="0"/>
</g>
</g>
<g stroke="{INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
  <g transform="rotate(-18 70 300)"><rect x="40" y="270" width="60" height="76" fill="#fff"/><path d="M50 290 h40 M50 304 h40 M50 318 h28" fill="none" stroke-width="3"/></g>
  <g transform="rotate(14 120 350)"><rect x="96" y="320" width="54" height="68" fill="#fff"/><path d="M106 338 h34 M106 352 h34" fill="none" stroke-width="3"/></g>
</g>
{bocadillo('¡Dice el jefe que…!', 'der', 220, 25)}''')

# ---------------------------------------------------------------- El Agorero (Fauna de proyecto)
piel = '#e9b892'
svg('agorero', 'El Agorero', fondo('agorero', '#b9c4cc', '#8c99a3') + f'''
<g {TRAZO}>
  <g transform="translate(-70 -24) scale(.72)">
    <path d="M100 150 Q96 112 132 110 Q142 82 176 90 Q196 66 226 84 Q258 76 266 108 Q300 110 296 146 Q296 166 270 166 L126 166 Q100 166 100 150 Z" fill="#5f6b75"/>
    <path d="M140 180 l-10 26 M180 182 l-10 26 M220 182 l-10 26 M260 180 l-10 26" fill="none" stroke="#2f6fa8" stroke-width="7"/>
  </g>
  <path d="M55 400 C62 324 120 292 200 288 C280 292 338 324 345 400 Z" fill="#4a7a5c"/>
  <path d="M170 292 L200 322 L230 292" fill="#fff"/>
  <path d="M176 252 L176 294 Q200 306 224 294 L224 252" fill="{piel}"/>
  {cabeza(piel, 222)}
  <path d="M132 214 C128 186 140 168 162 162 C176 158 188 166 200 166 C214 166 226 158 240 162 C262 168 274 186 268 214 C258 196 240 188 200 190 C160 188 142 196 132 214 Z" fill="#6b4a33"/>
  {ojos(214, mirada=(-3, 2), cejas='firme', gafas=True, abiertos=0.8)}
  {nariz(232)}
  <path d="M178 270 Q200 258 222 270" fill="none"/>
  <path d="M90 372 Q140 330 200 344 Q260 330 310 372 L300 400 L100 400 Z" fill="#3c6650"/>
  <ellipse cx="150" cy="352" rx="22" ry="15" fill="{piel}"/>
  <ellipse cx="250" cy="352" rx="22" ry="15" fill="{piel}"/>
</g>
{bocadillo('Esto no me cuadra', 'der', 210, 26)}''')

print('ok')
