/* Ubicación en la Yarda */
(function () {
'use strict';
const VERSION = '1.4.0';
const Y = window.YARD, $ = id => document.getElementById(id);
const AC = { A: '#C93B3B', B: '#23804A', C: '#2F6FD6', D: '#F0B323', E: '#8E44C0', F: '#0F7A7A', G: '#B8561A', Privado: '#5C6B7A' };
const ink = a => a === 'D' ? '#0F2A44' : '#FFFFFF';
const NAVY = '#0F2A44', YEL = '#FFC727';

/* ---------- idioma ---------- */
const EN = {
  'Volver': 'Back', '¿Dónde está el carro?': 'Where is the car?', '1. Escribe la ubicación': '1. Type the location',
  'Ejemplo:': 'Example:', '(está en la hoja del carro)': "(it's on the car's sheet)", 'BUSCAR': 'SEARCH',
  'Escanear con la cámara': 'Scan with the camera', '2. O toca un área': '2. Or tap an area', 'Ver mapa de toda la yarda': 'See the whole yard map',
  'El carro está en': 'The car is at', 'ÁREA': 'AREA', 'FILA': 'ROW', 'POSICIÓN': 'POSITION', 'FONDO': 'DEPTH',
  'Así se ve en la yarda': 'This is where it is in the yard', 'VER MAPA GRANDE': 'SEE BIG MAP', 'Buscar otro carro': 'Find another car',
  'No encontramos': "We couldn't find", 'Revisa el código. Siempre tiene 3 partes:': 'Check the code. It always has 3 parts:',
  'Fila': 'Row', 'Posición': 'Position', 'Fondo': 'Depth', '¿Quisiste decir…?': 'Did you mean…?', 'ESCRIBIR DE NUEVO': 'TYPE AGAIN',
  'Buscar en el mapa': 'Look on the map', 'Centrar': 'Center', 'Toca una fila para verla en el mapa.': 'Tap a row to see it on the map.',
  'Cerrar': 'Close', 'PRIVADO': 'PRIVATE', 'Área': 'Area', 'filas': 'rows', 'lugares': 'spots', 'posiciones': 'positions',
  'de fondo': 'deep', 'de': 'of', 'en la fila': 'in the row', 'Bahías': 'Bays', 'Over Flow': 'Over Flow',
  'Un solo carro en esa posición': 'Only one car in that position', 'el más atrás (lejos del pasillo)': 'the furthest back (away from the aisle)',
  'el más cerca del pasillo': 'the closest to the aisle', 'en el medio': 'in the middle', 'Falta el fondo': 'Depth missing',
  'El punto amarillo es el carro': 'The yellow dot is the car', 'La fila amarilla es la que buscas': 'The row with the yellow border is the one you want',
  'Escribe un código': 'Type a code', 'Ese código no tiene el formato de la yarda.': "That code isn't in the yard format.",
  'La fila': 'Row', 'no existe.': "doesn't exist.", 'solo tiene': 'only has', 'En': 'At', 'solo hay fondo': 'there is only depth',
  'Parqueadero PRIVADO, afuera de la yarda.': 'PRIVATE car park, outside the yard.', 'Zona Over Flow.': 'Over Flow zone.',
  'Puesto con cargador AC.': 'Spot with an AC charger.', 'Puesto con cargador DC (por confirmar).': 'Spot with a DC charger (to be confirmed).',
  'Carros almacenados (sin cargador).': 'Stored cars (no charger).', 'Junto a la washing station.': 'Next to the washing station.',
  'Fila pegada a la Dispatch Office.': 'Row next to the Dispatch Office.', 'Fila al lado de la entrada de la yarda.': 'Row next to the yard entrance.',
  'En el plano aparece como C02 y C03.': 'On the plan it shows as C02 and C03.', 'El lugar en el mapa es aproximado.': 'The spot on the map is approximate.',
  'Abriendo cámara…': 'Opening camera…', 'Apunta al código QR o de barras': 'Point at the QR code or barcode',
  'No se pudo abrir la cámara. Revisa el permiso en Ajustes > Safari > Cámara.': "Couldn't open the camera. Check Settings > Safari > Camera.",
  'No encontré un código de ubicación en:': "I didn't find a location code in:", 'Mapa de la yarda': 'Yard map',
  'Toca una fila para ver su nombre.': 'Tap a row to see its name.', 'Abre o cierra dos dedos para acercar o alejar.': 'Pinch with two fingers to zoom in or out.', 'Entrada': 'Entrance', 'Oficina': 'Office',
  'Áreas': 'Areas', 'Mi ubicación': 'My location', 'Calibrar GPS': 'Calibrate GPS', '¿CÓMO LLEGO?': 'HOW DO I GET THERE?', 'Dejar de seguir': 'Stop following', 'Buscando tu ubicación…': 'Finding your location…', 'Activa la ubicación para Safari en Ajustes > Privacidad > Localización.': 'Turn on location for Safari in Settings > Privacy > Location Services.', 'Primero hay que calibrar el GPS con 2 esquinas de la yarda.': 'First the GPS must be calibrated with 2 corners of the yard.', 'Estás a': 'You are', 'del carro': 'from the car', 'Sigue la línea azul hasta el punto amarillo.': 'Follow the blue line to the yellow dot.', 'Tú (punto azul)': 'You (blue dot)', 'Parece que no estás en la yarda.': 'It looks like you are not in the yard.', 'precisión': 'accuracy', 'CALIBRAR': 'CALIBRATE', 'Párate en una esquina que reconozcas y toca ese mismo lugar en el mapa.': 'Stand at a corner you recognise and tap that same spot on the map.', 'Leyendo el GPS… quédate quieto.': 'Reading GPS… stay still.', 'Punto guardado': 'Point saved', 'Ve a otra esquina lejos de aquí y repite. Con 2 ya funciona; 3 es mejor.': 'Go to another corner far from here and repeat. 2 is enough; 3 is better.', 'No se pudo leer el GPS. Sal a un lugar abierto e inténtalo otra vez.': 'Could not read the GPS. Go to an open spot and try again.', 'Terminar': 'Done', 'Borrar calibración': 'Clear calibration', 'Copiar calibración': 'Copy calibration', 'Calibración copiada. Mándamela para dejarla fija en la app.': 'Calibration copied. Send it to me to make it permanent in the app.', 'puntos': 'points', 'GPS listo': 'GPS ready', 'GPS sin calibrar': 'GPS not calibrated', '¿Borrar la calibración de este celular?': 'Clear the calibration on this phone?', 'GPS débil': 'Weak GPS', 'Calle (carros y personas)': 'Street (cars and people)', 'Separación (no se pasa)': "Divider (can't cross)", 'Ver la fila': 'See the row', 'Editar mapa': 'Edit map', 'Toca una fila o una calle para moverla.': 'Tap a row or a street to move it.', 'Paso': 'Step', 'calle': 'street', 'Calle': 'Street', 'Posición 1': 'Position 1', 'izquierda': 'left', 'derecha': 'right', 'arriba': 'top', 'abajo': 'bottom', 'Es fila': 'Make it a row', 'Es calle': 'Make it a street', 'Los cambios se guardan solo en este celular.': 'Changes are saved on this phone only.', 'Mapa copiado. Pégamelo en el chat para dejarlo fijo para todos.': 'Map copied. Paste it to me in the chat to make it permanent for everyone.', 'Copiar mapa': 'Copy map', '¿Volver al mapa original? Se borran tus cambios en este celular.': 'Go back to the original map? Your changes on this phone will be deleted.', 'EDITAR MAPA': 'EDIT MAP', 'Ancho': 'Width', 'Alto': 'Height', 'Girar': 'Rotate', 'Pos. 1 al otro lado': 'Pos. 1 to other end', 'Borrar calle': 'Delete street', 'Nueva calle': 'New street', 'Deshacer': 'Undo', 'Volver al original': 'Back to original', 'Mover': 'Move',
  'y': 'and', 'Ubicación en la Yarda': 'Yard Locator', 'No encontrado': 'Not found', 'carros de fondo': 'cars deep', 'carro de fondo': 'car deep'
};
let lang = 'es';
try { lang = localStorage.getItem('yl') || ((navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en'); } catch (e) {}
const tr = s => lang === 'en' && EN[s] !== undefined ? EN[s] : s;
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(n => { n.textContent = tr(n.dataset.t); });
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  $('back').setAttribute('aria-label', tr('Volver'));
  route();
}
document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { lang = b.dataset.lang; try { localStorage.setItem('yl', lang); } catch (e) {} applyLang(); });

/* ---------- utilidades ---------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const p2 = n => String(n).padStart(2, '0');
const codeOf = (r, p, f) => r + '-' + p2(p) + (f ? '-' + p2(f) : '');
function toast(m) { const t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2600); }
const ROWS = Y.rows;
const nPos = r => ROWS[r].m.length;
const topBit = m => { let k = 0; while (m >> k) k++; return k; };
const fondoMax = r => Math.max(...ROWS[r].m.map(topBit));
const has = (r, p, f) => !!(ROWS[r] && ROWS[r].m[p - 1] && (ROWS[r].m[p - 1] >> (f - 1)) & 1);
const fondos = (r, p) => { const m = ROWS[r].m[p - 1] || 0, a = []; for (let k = 0; k < 32; k++) if ((m >> k) & 1) a.push(k + 1); return a; };
const ALL = []; for (const r in ROWS) ROWS[r].m.forEach((m, i) => { for (let k = 0; k < 32; k++) if ((m >> k) & 1) ALL.push(codeOf(r, i + 1, k + 1)); });

/* ---------- leer el código ---------- */
function parse(raw) {
  const s = String(raw || '').toUpperCase().replace(/[‐-―−_.,/\\]/g, '-').replace(/\s+/g, ' ').trim();
  if (!s) return null;
  let m = s.match(/^([A-G])\s*-?\s*0*(\d{1,2})(?:\s*[- ]\s*0*(\d{1,3})(?:\s*[- ]\s*0*(\d{1,3}))?)?$/);
  if (!m) { const c = s.replace(/[^A-Z0-9]/g, ''); const k = c.match(/^([A-G])(\d{2})(\d{2})?(\d{2})?$/); if (k) m = [c, k[1], k[2], k[3], k[4]]; }
  if (!m) return { bad: true, raw: s };
  return { row: m[1] + p2(+m[2]), pos: m[3] ? +m[3] : 0, fon: m[4] ? +m[4] : 0, raw: s };
}
function findIn(text) {
  const s = String(text || '').toUpperCase();
  const m = s.match(/([A-G])\s*0?(\d{1,2})\s*[-\s]\s*0*(\d{1,3})\s*[-\s]\s*0*(\d{1,3})/) || s.match(/\b([A-G])(\d{2})(\d{2})(\d{2})\b/);
  return m ? codeOf(m[1] + p2(+m[2]), +m[3], +m[4]) : '';
}
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function suggest(q) {
  const k = q.raw.replace(/[^A-Z0-9]/g, ''), key = q.row ? codeOf(q.row, q.pos || 1, q.fon || 1).replace(/-/g, '') : k;
  return ALL.map(c => { const cc = c.replace(/-/g, ''); let sc = Math.min(lev(key, cc), lev(k, cc)) * 10;
    if (q.row && c.startsWith(q.row)) sc -= 5; if (q.row && q.pos && c.startsWith(codeOf(q.row, q.pos) + '-')) sc -= 4;
    if (q.row && q.pos && ROWS[q.row] && c.startsWith(q.row)) sc += Math.min(9, Math.abs(+c.slice(4, 6) - q.pos)) * 0.3;
    return [sc, c]; }).sort((a, b) => a[0] - b[0]).slice(0, 3).map(x => x[1]);
}

/* ---------- mapa (SVG) ---------- */
const G = Y.geo, LD = Y.land;
/* Calles: rectángulos donde pasan carros y personas. Sabik puede corregir el mapa con "Editar mapa" (se guarda en este celular). */
const SW = 18;
let SR = new Set(LD.sr || []); // filas Over Flow que en la realidad son calle
try { const e = JSON.parse(localStorage.getItem('ymapEd') || 'null'); if (e && e.geo && e.st) { for (const k in e.geo) if (G[k]) G[k] = e.geo[k]; LD.st = e.st; SR = new Set(e.sr || []); } } catch (e) {}
const stRect = (b, i, sel) => { const [x, y, w, h] = b, hor = w >= h;
  return '<g' + (i != null ? ' data-st="' + i + '"' : '') + '><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#56616D"/>' +
    (hor ? '<line x1="' + (x + 4) + '" y1="' + (y + h / 2) + '" x2="' + (x + w - 4) + '" y2="' + (y + h / 2) + '"' : '<line x1="' + (x + w / 2) + '" y1="' + (y + 4) + '" x2="' + (x + w / 2) + '" y2="' + (y + h - 4) + '"') +
    ' stroke="#fff" stroke-width="1.6" stroke-dasharray="9 7"/></g>'; };
function dotXY(r, p) {
  const g = G[r]; if (!g) return null;
  const [x, y, w, h, d] = g, N = nPos(r), t = p ? (p - 0.5) / N : 0.5;
  if (d === 'x+') return [x + t * w, y + h / 2];
  if (d === 'x-') return [x + w - t * w, y + h / 2];
  if (d === 'y+') return [x + w / 2, y + t * h];
  if (d === 'y-') return [x + w / 2, y + h - t * h];
  return [x + w / 2, y + h / 2];
}
const areaOf = r => ROWS[r] ? ROWS[r].a : (r === 'C03' ? 'C' : r[0]);
function svgMap(o) {
  o = o || {}; const hl = o.hl || '', hlSet = new Set(hl ? [hl] : []); if (hl === 'C02') hlSet.add('C03');
  const lab = o.labels !== false, fs = o.fs || 15;
  const vb = o.vb || [0, 0, Y.W, Y.H];
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb.join(' ') + '"' + (o.w ? ' width="' + o.w + '" height="' + Math.round(o.w * vb[3] / vb[2]) + '"' : '') + ' role="img" aria-label="' + esc(o.aria || tr('Mapa de la yarda')) + '">';
  s += '<rect x="0" y="0" width="' + Y.W + '" height="' + Y.H + '" fill="#C9D1D9"/>';
  // parqueadero privado
  const pv = LD.priv; s += '<rect x="' + pv[0] + '" y="' + pv[1] + '" width="' + pv[2] + '" height="' + pv[3] + '" rx="6" fill="none" stroke="' + NAVY + '" stroke-width="3" stroke-dasharray="8 5"/>';
  LD.st.forEach((b, i) => { s += stRect(b, o.edit ? i : null); });
  for (const r in G) {
    const [x, y, w, h] = G[r], a = areaOf(r), of = ROWS[r] && ROWS[r].t === 'O', on = hlSet.has(r), dim = hl && !on;
    if (SR.has(r)) { const hor = w >= h, b = hor ? [x, y + h / 2 - SW / 2, w, SW] : [x + w / 2 - SW / 2, y, SW, h];
      s += '<g data-row="' + r + '"' + (dim ? ' opacity="0.45"' : '') + '>' + stRect(b) + (o.edit ? '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="3 3"/>' : '') + '</g>'; continue; }
    const fill = of ? '#EEF1F4' : AC[a] || '#888';
    s += '<g data-row="' + (r === 'C03' ? 'C02' : r) + '" style="cursor:pointer"' + (dim ? ' opacity="0.45"' : '') + '>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + fill + '"' + (of ? ' stroke="#6B7C8D" stroke-width="1.5" stroke-dasharray="5 3"' : '') + '/>';
    if (lab) { const vert = h > w * 1.6, txt = r === 'G09' ? 'G09 PRIVADO' : r, col = of ? '#4A5A6A' : ink(a), f = Math.min(fs, (vert ? w : h) * 0.8);
      if (f >= 7) s += '<text x="' + (x + w / 2) + '" y="' + (y + h / 2) + '" font-size="' + f + '" font-weight="800" fill="' + col + '" text-anchor="middle" dominant-baseline="central"' + (vert ? ' transform="rotate(-90 ' + (x + w / 2) + ' ' + (y + h / 2) + ')"' : '') + ' font-family="system-ui,sans-serif">' + esc(txt) + '</text>'; }
    s += '</g>';
  }
  const box = (b, fill, txt, col, f) => '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="4" fill="' + fill + '" stroke="' + NAVY + '" stroke-width="2"/>' + (lab ? '<text x="' + (b[0] + b[2] / 2) + '" y="' + (b[1] + b[3] / 2) + '" font-size="' + f + '" font-weight="800" fill="' + col + '" text-anchor="middle" dominant-baseline="central" font-family="system-ui,sans-serif">' + esc(txt) + '</text>' : '');
  s += '<rect x="' + LD.ac[0] + '" y="' + LD.ac[1] + '" width="' + LD.ac[2] + '" height="' + LD.ac[3] + '" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/>';
  s += '<rect x="' + LD.dc[0] + '" y="' + LD.dc[1] + '" width="' + LD.dc[2] + '" height="' + LD.dc[3] + '" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/>';
  s += box(LD.wash, '#BFE3F2', 'Washing', NAVY, 10);
  s += box(LD.dispatch, NAVY, 'Dispatch', '#fff', 11);
  s += box(LD.common, '#fff', tr('Oficina'), NAVY, 11);
  s += box(LD.entry, YEL, tr('Entrada'), NAVY, 9);
  if (o.me) { const m = o.me;
    if (o.dot) s += '<line x1="' + m.x + '" y1="' + m.y + '" x2="' + o.dot[0] + '" y2="' + o.dot[1] + '" stroke="#1D6FE8" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round"/>';
    s += '<circle cx="' + m.x + '" cy="' + m.y + '" r="' + Math.max(14, m.r) + '" fill="#1D6FE8" fill-opacity="0.15" stroke="#1D6FE8" stroke-opacity="0.4"/>';
    s += '<circle cx="' + m.x + '" cy="' + m.y + '" r="10" fill="#1D6FE8" stroke="#fff" stroke-width="4"/>'; }
  if (o.cal) for (const c of o.cal) s += '<circle cx="' + c.x + '" cy="' + c.y + '" r="9" fill="#fff" stroke="#1D6FE8" stroke-width="4"/>';
  if (o.dot) { const [cx, cy] = o.dot, R = o.dotR || 12;
    s += '<circle class="pulse" cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + YEL + '" stroke-width="5"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="' + YEL + '" stroke="' + NAVY + '" stroke-width="4"/>'; }
  if (hl && G[hl] && lab) { const [x, y, w, h] = G[hl], ty = y > 40 ? y - 30 : y + h + 8, tw = hl.length * 14 + 20;
    s += '<rect x="' + (x + w / 2 - tw / 2) + '" y="' + ty + '" width="' + tw + '" height="24" rx="6" fill="' + NAVY + '"/><text x="' + (x + w / 2) + '" y="' + (ty + 12) + '" font-size="17" font-weight="900" fill="' + YEL + '" text-anchor="middle" dominant-baseline="central" font-family="system-ui,sans-serif">' + hl + '</text>'; }
  if (hl && G[hl]) { const [x, y, w, h] = G[hl]; s += '<rect x="' + (x - 3) + '" y="' + (y - 3) + '" width="' + (w + 6) + '" height="' + (h + 6) + '" rx="5" fill="none" stroke="' + YEL + '" stroke-width="5"/><rect x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="7" fill="none" stroke="' + NAVY + '" stroke-width="3"/>'; }
  if (o.sel) { const b = o.sel; s += '<rect x="' + (b[0] - 4) + '" y="' + (b[1] - 4) + '" width="' + (b[2] + 8) + '" height="' + (b[3] + 8) + '" fill="none" stroke="#1D6FE8" stroke-width="4" stroke-dasharray="8 5"/>'; }
  return s + '</svg>';
}
function cropFor(r, pt) {
  const g = G[r]; if (!g) return [0, 0, Y.W, Y.H];
  const [x, y, w, h] = g, cx = pt ? pt[0] : x + w / 2, cy = pt ? pt[1] : y + h / 2;
  let W = Math.max(440, Math.min(w + 160, 700)), H = W * 0.78;
  if (h + 120 > H) { H = Math.min(h + 120, 700); W = Math.max(W, H / 0.78); }
  let vx = Math.max(0, Math.min(Y.W - W, cx - W / 2)), vy = Math.max(0, Math.min(Y.H - H, cy - H / 2));
  return [Math.round(vx), Math.round(vy), Math.round(Math.min(W, Y.W)), Math.round(Math.min(H, Y.H))];
}

/* ---------- pantallas ---------- */
const SCR = ['home', 'res', 'nf', 'map', 'area'];
function show(id, title) {
  SCR.forEach(s => $('s-' + s).hidden = s !== id);
  $('back').hidden = id === 'home'; $('ttl').textContent = title || tr('Ubicación en la Yarda');
  window.scrollTo(0, 0);
}
function go(h) { if (location.hash === h) route(); else location.hash = h; }
$('back').onclick = () => { let nav = false; try { nav = !!sessionStorage.getItem('yNav'); } catch (e) {} if (history.length > 1 && nav) history.back(); else go('#/'); };
window.addEventListener('hashchange', () => { try { sessionStorage.setItem('yNav', '1'); } catch (e) {} route(); });

function home() {
  show('home');
  $('areas').innerHTML = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(a => '<button style="background:' + AC[a] + ';color:' + ink(a) + '" data-area="' + a + '" aria-label="' + esc(tr('Área') + ' ' + a) + '">' + a + '</button>').join('')
    + '<button class="priv" style="background:' + AC.Privado + '" data-area="Privado">' + esc(tr('PRIVADO')) + '<small>G09</small></button>';
}
function notes(r, p) {
  const out = [];
  if (r === 'G09') out.push(['red', tr('Parqueadero PRIVADO, afuera de la yarda.')]);
  if (ROWS[r].t === 'O') out.push(['', tr('Zona Over Flow.')]);
  if (r === 'A17' && p >= 4 && p <= 13) out.push(['', tr('Puesto con cargador AC.')]);
  if (r === 'A04' && p >= 7 && p <= 20) out.push(['', tr('Puesto con cargador DC (por confirmar).')]);
  if (r === 'A04' && p >= 21) out.push(['', tr('Carros almacenados (sin cargador).')]);
  if (r === 'A03' && p >= 14) out.push(['', tr('Junto a la washing station.')]);
  if (r === 'A01') out.push(['', tr('Fila pegada a la Dispatch Office.')]);
  if (r === 'A13') out.push(['', tr('Fila al lado de la entrada de la yarda.')]);
  if (r === 'C02') out.push(['', tr('En el plano aparece como C02 y C03.')]);
  if (G[r] && G[r][5]) out.push(['', tr('El lugar en el mapa es aproximado.')]);
  const ico = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0F2A44" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/></svg>';
  return out.map(n => '<div class="warn ' + n[0] + '">' + ico + '<span>' + esc(n[1]) + '</span></div>').join('');
}
function result(q) {
  const r = q.row, p = q.pos, f = q.fon, a = ROWS[r].a, N = nPos(r);
  show('res', codeOf(r, p, f));
  $('rCode').textContent = codeOf(r, p, f);
  $('tA').style.background = AC[a]; $('tA').style.color = ink(a);
  $('vA').textContent = a === 'Privado' ? 'G09' : a; $('sA').textContent = a === 'Privado' ? tr('PRIVADO') : (ROWS[r].t === 'O' ? tr('Over Flow') : tr('Bahías'));
  $('vF').textContent = r; $('sF').textContent = N + ' ' + tr('posiciones');
  $('vP').textContent = p; $('sP').textContent = tr('de') + ' ' + N + ' ' + tr('en la fila');
  if (f) { const fs = fondos(r, p), nf = fs[fs.length - 1];
    $('vD').textContent = f;
    $('sD').textContent = nf === 1 ? tr('Un solo carro en esa posición') : tr('de') + ' ' + nf + ' · ' + (f === 1 ? tr('el más atrás (lejos del pasillo)') : f === nf ? tr('el más cerca del pasillo') : tr('en el medio'));
  } else { $('vD').textContent = '—'; $('sD').textContent = tr('Falta el fondo'); }
  $('rWarn').innerHTML = notes(r, p);
  const pt = dotXY(r, p), vb = cropFor(r, pt);
  $('mini').innerHTML = svgMap({ hl: r, dot: pt, vb, fs: 16, dotR: 11, aria: tr('El punto amarillo es el carro') + ': ' + codeOf(r, p, f) });
  $('miniCap').textContent = tr('El punto amarillo es el carro');
  $('bigMap').onclick = () => go('#/map/' + codeOf(r, p, f));
}
function notFound(q) {
  show('nf', tr('No encontrado')); $('nCode').textContent = q.raw;
  let why;
  if (q.bad || !q.row) why = tr('Ese código no tiene el formato de la yarda.');
  else if (!ROWS[q.row]) why = tr('La fila') + ' ' + q.row + ' ' + tr('no existe.');
  else if (q.pos > nPos(q.row) || q.pos < 1) why = tr('La fila') + ' ' + q.row + ' ' + tr('solo tiene') + ' ' + nPos(q.row) + ' ' + tr('posiciones') + '.';
  else why = tr('En') + ' ' + codeOf(q.row, q.pos) + ' ' + tr('solo hay fondo') + ' ' + fondos(q.row, q.pos).join(', ').replace(/, (\d+)$/, ' ' + tr('y') + ' $1') + '.';
  $('nWhy').innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C93B3B" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/></svg><span>' + esc(why) + '</span>';
  const sg = suggest(q);
  $('nSugW').hidden = !sg.length;
  $('nSug').innerHTML = sg.map(c => '<button data-go="' + c + '">' + c + '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>').join('');
  $('nMap').onclick = () => go('#/map' + (q.row && ROWS[q.row] ? '/' + q.row : ''));
}
let zoom = 1, mapTarget = null;
function mapScreen(arg) {
  let r = '', pt = null, title = tr('Mapa de la yarda');
  if (arg) { const q = parse(arg); if (q && !q.bad && ROWS[q.row]) { r = q.row; if (q.pos && q.pos <= nPos(r)) pt = dotXY(r, q.pos); title = q.pos ? codeOf(r, q.pos, q.fon) : r; } }
  show('map', title);
  mapTarget = { r, pt: pt || (r ? dotXY(r, 0) : null), dot: !!pt };
  $('mapHead').textContent = r ? (tr('Fila') + ' ' + r + ' · ' + nPos(r) + ' ' + tr('posiciones') + ' · ' + fondoMax(r) + ' ' + tr(fondoMax(r) === 1 ? 'carro de fondo' : 'carros de fondo')) : tr('Toca una fila para ver su nombre.');
  zoom = r ? 2.2 : 1; drawFull(true); gpsUI();
  try { if (sessionStorage.getItem('yGo')) { sessionStorage.removeItem('yGo'); startTrack(true); } } catch (e) {}
  $('legend').innerHTML = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(a => '<span><i style="background:' + AC[a] + '"></i>' + a + '</span>').join('') + '<span><i style="background:' + AC.Privado + '"></i>G09</span><span><i style="background:#56616D;height:10px"></i>' + esc(tr('Calle (carros y personas)')) + '</span>';
}
function drawFull(center) {
  const box = $('full'), w = Math.round(box.clientWidth * zoom);
  if (ED.on) { box.innerHTML = svgMap({ w, fs: 15, edit: true, sel: edBox() }); if (center) centerMap(); return; }
  box.innerHTML = svgMap({ hl: mapTarget.r, dot: mapTarget.dot ? mapTarget.pt : null, w, fs: 15, dotR: 12, me: GPS.me, cal: GPS.calibrating ? GPS.cal : null });
  if (center) centerMap();
}
function centerMap() {
  const box = $('full'), sc = box.scrollWidth / Y.W;
  const p = mapTarget && mapTarget.pt ? mapTarget.pt : [Y.W / 2, Y.H / 2];
  box.scrollLeft = p[0] * sc - box.clientWidth / 2; box.scrollTop = p[1] * sc - box.clientHeight / 2;
}
function sizeSvg() {
  const box = $('full'), svg = box.querySelector('svg'); if (!svg) return;
  const w = Math.round(box.clientWidth * zoom); svg.setAttribute('width', w); svg.setAttribute('height', Math.round(w * Y.H / Y.W));
}
// z = zoom nuevo; (px, py) = punto del mapa (coordenadas del plano) que debe quedar bajo (ax, ay) dentro de la caja
function setZoom(z, ax, ay, px, py) {
  const box = $('full'), sc0 = box.scrollWidth / Y.W;
  if (ax == null) { ax = box.clientWidth / 2; ay = box.clientHeight / 2; }
  if (px == null) { px = (box.scrollLeft + ax) / sc0; py = (box.scrollTop + ay) / sc0; }
  zoom = Math.max(1, Math.min(8, z)); sizeSvg();
  const sc = box.scrollWidth / Y.W; box.scrollLeft = px * sc - ax; box.scrollTop = py * sc - ay;
}
/* zoom con los dedos (pellizcar) y con el trackpad */
let pinch = null, pinched = 0;
const tPt = (t, box) => { const r = box.getBoundingClientRect(); return [t.clientX - r.left, t.clientY - r.top]; };
$('full').addEventListener('touchstart', e => {
  if (e.touches.length !== 2) return;
  const box = $('full'), a = tPt(e.touches[0], box), b = tPt(e.touches[1], box), sc = box.scrollWidth / Y.W;
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, z: zoom, px: (box.scrollLeft + mx) / sc, py: (box.scrollTop + my) / sc };
  e.preventDefault();
}, { passive: false });
$('full').addEventListener('touchmove', e => {
  if (!pinch || e.touches.length !== 2) return;
  e.preventDefault();
  const box = $('full'), a = tPt(e.touches[0], box), b = tPt(e.touches[1], box);
  setZoom(pinch.z * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, pinch.px, pinch.py);
}, { passive: false });
$('full').addEventListener('touchend', e => { if (pinch && e.touches.length < 2) { pinch = null; pinched = Date.now(); } });
['gesturestart', 'gesturechange'].forEach(ev => $('full').addEventListener(ev, e => e.preventDefault()));
$('full').addEventListener('wheel', e => {
  if (!e.ctrlKey) return; e.preventDefault();
  const r = $('full').getBoundingClientRect(); setZoom(zoom * Math.exp(-e.deltaY / 150), e.clientX - r.left, e.clientY - r.top);
}, { passive: false });
$('zIn').onclick = () => setZoom(zoom * 1.5);
$('zOut').onclick = () => setZoom(zoom / 1.5);
$('zC').onclick = () => { zoom = mapTarget.r ? 2.2 : 1; sizeSvg(); centerMap(); };
$('full').addEventListener('click', e => { if (Date.now() - pinched < 400) return; if (ED.on) return edTap(e); if (GPS.calibrating) return calTap(e); const g = e.target.closest('[data-row]'); if (g) go('#/map/' + g.dataset.row); });
$('mini').addEventListener('click', () => $('bigMap').click());
function areaScreen(a) {
  const rs = Object.keys(ROWS).filter(r => ROWS[r].a === a);
  if (!rs.length) return go('#/');
  const tot = rs.reduce((n, r) => n + ROWS[r].m.reduce((k, m) => k + m.toString(2).split('1').length - 1, 0), 0);
  show('area', a === 'Privado' ? 'G09 · ' + tr('PRIVADO') : tr('Área') + ' ' + a);
  $('aT').textContent = a === 'Privado' ? 'G09 · ' + tr('PRIVADO') : tr('Área') + ' ' + a; $('aT').style.color = a === 'D' ? NAVY : AC[a];
  $('aS').textContent = rs.length + ' ' + tr('filas') + ' · ' + tot + ' ' + tr('lugares') + (a === 'Privado' ? ' · ' + tr('Parqueadero PRIVADO, afuera de la yarda.') : '');
  $('aList').innerHTML = rs.map(r => { const fm = fondoMax(r);
    return '<button data-go="#/map/' + r + '" style="border-left:14px solid ' + AC[a] + '"><span class="n">' + r + '</span><span class="d">' + nPos(r) + ' ' + esc(tr('posiciones')) + '<br>' + fm + ' ' + esc(tr(fm === 1 ? 'carro de fondo' : 'carros de fondo')) + '</span>' + (ROWS[r].t === 'O' ? '<span class="tag">OVER FLOW</span>' : '') + '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>'; }).join('');
}
function route() {
  const h = decodeURIComponent(location.hash || '#/'), part = h.replace(/^#\/?/, '').split('/');
  if (part[0] === 'c' && part[1]) {
    const q = parse(part[1]);
    if (q && !q.bad && ROWS[q.row] && !q.pos) return mapScreen(q.row);
    if (q && !q.bad && ROWS[q.row] && q.pos >= 1 && q.pos <= nPos(q.row) && (!q.fon || has(q.row, q.pos, q.fon))) return result(q);
    return notFound(q || { bad: true, raw: part[1] });
  }
  if (part[0] === 'map') return mapScreen(part[1] || '');
  if (part[0] === 'area' && part[1]) return areaScreen(part[1]);
  home();
}
function search(v) {
  const q = parse(v);
  if (!q) { toast(tr('Escribe un código')); $('code').focus(); return; }
  go('#/c/' + encodeURIComponent(q.bad ? q.raw : (q.pos ? codeOf(q.row, q.pos, q.fon) : q.row)));
}
$('f').onsubmit = e => { e.preventDefault(); $('code').blur(); search($('code').value); };
document.body.addEventListener('click', e => {
  const b = e.target.closest('[data-area],[data-go]'); if (!b) return;
  if (b.dataset.area) go('#/area/' + b.dataset.area);
  else { const g = b.dataset.go; go(g.startsWith('#') ? g : '#/c/' + g); }
});
$('seeMap').onclick = () => go('#/map');
$('again').onclick = () => { $('code').value = ''; go('#/'); setTimeout(() => $('code').focus(), 50); };
$('retry').onclick = () => { go('#/'); setTimeout(() => { $('code').focus(); $('code').select(); }, 50); };
window.addEventListener('resize', () => { if (!$('s-map').hidden) drawFull(true); });

/* ---------- GPS: punto azul de la persona ---------- */
const CAL0 = []; // calibración fija (se llena cuando Sabik la mande)
const GPS = { cal: [], me: null, watch: null, calibrating: false, fit: null, follow: false };
try { GPS.cal = JSON.parse(localStorage.getItem('ycal') || 'null') || CAL0.slice(); } catch (e) { GPS.cal = CAL0.slice(); }
const toM = (lat, lon, o) => [(lon - o[1]) * Math.cos(o[0] * Math.PI / 180) * 111320, -(lat - o[0]) * 110540];
function fitCal() {
  const c = GPS.cal; GPS.fit = null; if (c.length < 2) return;
  const o = [c[0].lat, c[0].lon], Z = c.map(p => toM(p.lat, p.lon, o)), W = c.map(p => [p.x, p.y]), n = c.length;
  const zc = [0, 1].map(k => Z.reduce((t, z) => t + z[k], 0) / n), wc = [0, 1].map(k => W.reduce((t, w) => t + w[k], 0) / n);
  let ar = 0, ai = 0, d = 0;
  for (let i = 0; i < n; i++) { const zx = Z[i][0] - zc[0], zy = Z[i][1] - zc[1], wx = W[i][0] - wc[0], wy = W[i][1] - wc[1]; ar += wx * zx + wy * zy; ai += wy * zx - wx * zy; d += zx * zx + zy * zy; }
  if (d < 25) return; // los puntos están muy juntos (menos de ~5 m)
  ar /= d; ai /= d;
  GPS.fit = { o, ar, ai, bx: wc[0] - (ar * zc[0] - ai * zc[1]), by: wc[1] - (ai * zc[0] + ar * zc[1]), s: Math.hypot(ar, ai) };
}
function toMap(lat, lon) { const f = GPS.fit, z = toM(lat, lon, f.o); return [f.ar * z[0] - f.ai * z[1] + f.bx, f.ai * z[0] + f.ar * z[1] + f.by]; }
fitCal();
function gpsUI() {
  const on = !!GPS.watch;
  $('gMe').innerHTML = '<span>' + esc(on ? tr('Dejar de seguir') : tr('Mi ubicación')) + '</span>';
  $('gMe').classList.toggle('on', on);
  $('gCal').hidden = GPS.calibrating;
  $('calP').hidden = !GPS.calibrating;
  $('gInfo').textContent = GPS.calibrating ? '' : (GPS.fit ? tr('GPS listo') + ' · ' + GPS.cal.length + ' ' + tr('puntos') : tr('GPS sin calibrar'));
}
function meInfo() {
  const el = $('mapHead'); if (!GPS.me) return;
  const m = GPS.me, acc = Math.round(m.acc);
  if (m.x < -300 || m.y < -300 || m.x > Y.W + 300 || m.y > Y.H + 300) { el.textContent = tr('Parece que no estás en la yarda.'); return; }
  if (mapTarget && mapTarget.dot) { const d = Math.round(Math.hypot(m.x - mapTarget.pt[0], m.y - mapTarget.pt[1]) / GPS.fit.s);
    el.textContent = tr('Estás a') + ' ' + d + ' m ' + tr('del carro') + ' (±' + acc + ' m). ' + tr('Sigue la línea azul hasta el punto amarillo.'); }
  else el.textContent = tr('Tú (punto azul)') + ' · ' + tr('precisión') + ' ±' + acc + ' m' + (acc > 25 ? ' · ' + tr('GPS débil') : '');
}
function startTrack(fitView) {
  if (!GPS.fit) { toast(tr('Primero hay que calibrar el GPS con 2 esquinas de la yarda.')); return; }
  if (!navigator.geolocation) return;
  $('mapHead').textContent = tr('Buscando tu ubicación…');
  let first = true;
  GPS.watch = navigator.geolocation.watchPosition(p => {
    const [x, y] = toMap(p.coords.latitude, p.coords.longitude);
    GPS.me = { x, y, r: p.coords.accuracy * GPS.fit.s, acc: p.coords.accuracy };
    if ($('s-map').hidden) return;
    drawFull(false); meInfo();
    if (first) { first = false; if (fitView && mapTarget.dot) fitBoth(); else centerOn([x, y]); }
  }, () => { stopTrack(); toast(tr('Activa la ubicación para Safari en Ajustes > Privacidad > Localización.')); }, { enableHighAccuracy: true, maximumAge: 2000, timeout: 20000 });
  gpsUI();
}
function stopTrack() { if (GPS.watch != null) navigator.geolocation.clearWatch(GPS.watch); GPS.watch = null; GPS.me = null; if (!$('s-map').hidden) { drawFull(false); } gpsUI(); }
function centerOn(p) { const box = $('full'), sc = box.scrollWidth / Y.W; box.scrollLeft = p[0] * sc - box.clientWidth / 2; box.scrollTop = p[1] * sc - box.clientHeight / 2; }
function fitBoth() {
  const a = GPS.me, b = mapTarget.pt, box = $('full');
  const dx = Math.abs(a.x - b[0]) + 120, dy = Math.abs(a.y - b[1]) + 120;
  zoom = Math.max(1, Math.min(6, Math.min(box.clientWidth / (dx * box.clientWidth / Y.W), box.clientHeight / (dy * box.clientWidth / Y.W))));
  drawFull(false); centerOn([(a.x + b[0]) / 2, (a.y + b[1]) / 2]);
}
$('gMe').onclick = () => { if (GPS.watch != null) stopTrack(); else startTrack(false); };
$('gCal').onclick = () => { GPS.calibrating = true; $('calS').textContent = tr('Párate en una esquina que reconozcas y toca ese mismo lugar en el mapa.'); drawFull(false); gpsUI(); };
$('calDone').onclick = () => { GPS.calibrating = false; drawFull(false); gpsUI(); };
$('calClr').onclick = () => { if (!confirm(tr('¿Borrar la calibración de este celular?'))) return; GPS.cal = []; try { localStorage.removeItem('ycal'); } catch (e) {} fitCal(); stopTrack(); drawFull(false); gpsUI(); };
$('calCopy').onclick = async () => { const t = JSON.stringify(GPS.cal.map(c => ({ lat: +c.lat.toFixed(7), lon: +c.lon.toFixed(7), x: Math.round(c.x), y: Math.round(c.y) })));
  try { await navigator.clipboard.writeText(t); toast(tr('Calibración copiada. Mándamela para dejarla fija en la app.')); } catch (e) { prompt(tr('Copiar calibración'), t); } };
function readGPS() {
  return new Promise((res, rej) => {
    const got = []; let id = null;
    const end = () => { navigator.geolocation.clearWatch(id); const good = got.filter(p => p.accuracy <= 20).sort((a, b) => a.accuracy - b.accuracy).slice(0, 6);
      const use = good.length ? good : got.sort((a, b) => a.accuracy - b.accuracy).slice(0, 1);
      if (!use.length) return rej(new Error('gps'));
      res({ lat: use.reduce((t, p) => t + p.latitude, 0) / use.length, lon: use.reduce((t, p) => t + p.longitude, 0) / use.length, acc: use[0].accuracy }); };
    id = navigator.geolocation.watchPosition(p => { got.push(p.coords); if (got.filter(q => q.accuracy <= 10).length >= 6) { clearTimeout(t); end(); } }, () => {}, { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 });
    const t = setTimeout(end, 9000);
  });
}
async function calTap(e) {
  const svg = $('full').querySelector('svg'); if (!svg || !navigator.geolocation) return;
  const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const m = pt.matrixTransform(svg.getScreenCTM().inverse());
  $('calS').textContent = tr('Leyendo el GPS… quédate quieto.');
  try {
    const g = await readGPS();
    GPS.cal.push({ lat: g.lat, lon: g.lon, x: m.x, y: m.y, acc: Math.round(g.acc) });
    try { localStorage.setItem('ycal', JSON.stringify(GPS.cal)); } catch (x) {}
    fitCal(); drawFull(false);
    $('calS').textContent = tr('Punto guardado') + ' (' + GPS.cal.length + ', ±' + Math.round(g.acc) + ' m). ' + tr('Ve a otra esquina lejos de aquí y repite. Con 2 ya funciona; 3 es mejor.');
  } catch (x) { $('calS').textContent = tr('No se pudo leer el GPS. Sal a un lugar abierto e inténtalo otra vez.'); }
}
$('goCar').onclick = () => { try { sessionStorage.setItem('yGo', '1'); } catch (e) {} $('bigMap').click(); };
window.addEventListener('hashchange', () => { if ($('s-map').hidden && GPS.watch != null) stopTrack(); });

/* ---------- escáner ---------- */
let scan = null, lastAt = 0;
function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error(src)); document.head.appendChild(s); }); }
const CAMV = { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 }, advanced: [{ focusMode: 'continuous' }] };
function onCode(text) {
  const now = Date.now(); if (now - lastAt < 1200) return; lastAt = now;
  const c = findIn(text);
  if (!c) { $('camS').textContent = tr('No encontré un código de ubicación en:') + ' ' + String(text).slice(0, 40); return; }
  try { navigator.vibrate && navigator.vibrate(80); } catch (e) {}
  stopScan(); $('cam').hidden = true; $('code').value = c; search(c);
}
async function startScan() {
  const v = $('camv'); $('camS').textContent = tr('Abriendo cámara…'); $('cam').hidden = false;
  try {
    if ('BarcodeDetector' in window) {
      const fm = await window.BarcodeDetector.getSupportedFormats().catch(() => []);
      const want = ['qr_code', 'code_128', 'code_39', 'data_matrix', 'pdf417'].filter(f => fm.includes(f));
      if (want.length) {
        const det = new window.BarcodeDetector({ formats: want });
        const st = await navigator.mediaDevices.getUserMedia({ video: CAMV, audio: false });
        v.srcObject = st; await v.play(); $('camS').textContent = tr('Apunta al código QR o de barras');
        let alive = true; scan = { stop: () => { alive = false; st.getTracks().forEach(t => t.stop()); v.srcObject = null; } };
        const loop = async () => { if (!alive) return; try { const r = await det.detect(v); if (r && r[0]) onCode(r[0].rawValue); } catch (e) {} setTimeout(loop, 200); };
        loop(); return;
      }
    }
    if (!window.ZXing) await loadScript('https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js');
    const Z = window.ZXing, hints = new Map();
    hints.set(Z.DecodeHintType.POSSIBLE_FORMATS, [Z.BarcodeFormat.QR_CODE, Z.BarcodeFormat.CODE_128, Z.BarcodeFormat.CODE_39, Z.BarcodeFormat.DATA_MATRIX, Z.BarcodeFormat.PDF_417]);
    hints.set(Z.DecodeHintType.TRY_HARDER, true);
    const reader = new Z.BrowserMultiFormatReader(hints, 300);
    scan = { stop: () => { try { reader.reset(); } catch (e) {} } };
    const cb = r => { if (r) onCode(r.getText ? r.getText() : r.text); };
    if (reader.decodeFromConstraints) await reader.decodeFromConstraints({ video: CAMV }, v, cb); else await reader.decodeFromVideoDevice(undefined, v, cb);
    $('camS').textContent = tr('Apunta al código QR o de barras');
  } catch (e) { $('camS').textContent = tr('No se pudo abrir la cámara. Revisa el permiso en Ajustes > Safari > Cámara.'); }
}
function stopScan() { if (scan) { try { scan.stop(); } catch (e) {} scan = null; } }
$('scan').onclick = startScan;
$('camC').onclick = () => { stopScan(); $('cam').hidden = true; };
document.addEventListener('visibilitychange', () => { if (document.hidden) { stopScan(); $('cam').hidden = true; } });

/* ---------- Editar mapa: Sabik corrige filas y calles a mano ---------- */
const ED = { on: false, sel: null, step: 5, undo: [] };
const edSnap = () => JSON.stringify({ geo: G, st: LD.st, sr: [...SR] });
function edLoad(t) { const e = JSON.parse(t); for (const k in e.geo) G[k] = e.geo[k]; LD.st = e.st; SR = new Set(e.sr); }
function edSave() { try { localStorage.setItem('ymapEd', edSnap()); } catch (e) {} }
function edBox() { const s = ED.sel; if (!s) return null; return s.k === 'r' ? G[s.id] : LD.st[s.i]; }
const DIRS = { 'x+': 'izquierda', 'x-': 'derecha', 'y+': 'arriba', 'y-': 'abajo' };
function edUI() {
  $('edP').hidden = !ED.on; $('eBtn').hidden = ED.on;
  const s = ED.sel, b = edBox();
  $('edTools').hidden = !s;
  $('eStep').querySelector('span').textContent = tr('Paso') + ': ' + ED.step;
  $('eUndo').disabled = !ED.undo.length;
  if (!s) { $('edS').textContent = tr('Toca una fila o una calle para moverla.'); return; }
  const isR = s.k === 'r', d = isR ? G[s.id][4] : '';
  $('edS').textContent = (isR ? s.id + (SR.has(s.id) ? ' (' + tr('calle') + ')' : '') : tr('Calle') + ' ' + (s.i + 1)) + ' · ' + Math.round(b[2]) + '×' + Math.round(b[3]) +
    (DIRS[d] ? ' · ' + tr('Posición 1') + ': ' + tr(DIRS[d]) : '');
  $('eFlip').hidden = !isR || !DIRS[d]; $('eSR').hidden = !isR || !(ROWS[s.id] && ROWS[s.id].t === 'O'); $('eDel').hidden = isR;
  $('eSR').querySelector('span').textContent = isR && SR.has(s.id) ? tr('Es fila') : tr('Es calle');
}
function edDo(f) { ED.undo.push(edSnap()); if (ED.undo.length > 60) ED.undo.shift(); f(); edSave(); drawFull(false); edUI(); }
function edTap(e) {
  const t = e.target.closest('[data-st],[data-row]');
  if (!t) ED.sel = null; else if (t.dataset.st != null) ED.sel = { k: 's', i: +t.dataset.st }; else ED.sel = { k: 'r', id: t.dataset.row };
  drawFull(false); edUI();
}
const edMv = (dx, dy) => () => { if (ED.sel) edDo(() => { const b = edBox(); b[0] += dx * ED.step; b[1] += dy * ED.step; }); };
const edSz = (dw, dh) => () => { if (ED.sel) edDo(() => { const b = edBox(); b[2] = Math.max(6, b[2] + dw * ED.step); b[3] = Math.max(6, b[3] + dh * ED.step); }); };
$('eU').onclick = edMv(0, -1); $('eD').onclick = edMv(0, 1); $('eL').onclick = edMv(-1, 0); $('eR').onclick = edMv(1, 0);
$('eW-').onclick = edSz(-1, 0); $('eW+').onclick = edSz(1, 0); $('eH-').onclick = edSz(0, -1); $('eH+').onclick = edSz(0, 1);
$('eStep').onclick = () => { ED.step = ED.step === 1 ? 5 : ED.step === 5 ? 20 : 1; edUI(); };
$('eRot').onclick = () => { if (ED.sel) edDo(() => { const b = edBox(), cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2; [b[2], b[3]] = [b[3], b[2]]; b[0] = cx - b[2] / 2; b[1] = cy - b[3] / 2;
  if (ED.sel.k === 'r') b[4] = { 'x+': 'y+', 'x-': 'y-', 'y+': 'x+', 'y-': 'x-' }[b[4]] || b[4]; }); };
$('eFlip').onclick = () => { if (ED.sel && ED.sel.k === 'r') edDo(() => { const b = G[ED.sel.id]; b[4] = { 'x+': 'x-', 'x-': 'x+', 'y+': 'y-', 'y-': 'y+' }[b[4]] || b[4]; }); };
$('eSR').onclick = () => { if (ED.sel && ED.sel.k === 'r') edDo(() => { const r = ED.sel.id; SR.has(r) ? SR.delete(r) : SR.add(r); }); };
$('eDel').onclick = () => { if (ED.sel && ED.sel.k === 's') edDo(() => { LD.st.splice(ED.sel.i, 1); ED.sel = null; }); };
$('eNew').onclick = () => edDo(() => { const box = $('full'), sc = box.scrollWidth / Y.W, cx = (box.scrollLeft + box.clientWidth / 2) / sc, cy = (box.scrollTop + box.clientHeight / 2) / sc;
  LD.st.push([Math.round(cx - 75), Math.round(cy - SW / 2), 150, SW]); ED.sel = { k: 's', i: LD.st.length - 1 }; });
$('eUndo').onclick = () => { const t = ED.undo.pop(); if (!t) return; edLoad(t); ED.sel = null; edSave(); drawFull(false); edUI(); };
$('eBtn').onclick = () => { if (GPS.watch != null) stopTrack(); ED.on = true; ED.sel = null; ED.undo = []; drawFull(false); edUI(); toast(tr('Los cambios se guardan solo en este celular.')); };
$('eDone').onclick = () => { ED.on = false; ED.sel = null; drawFull(false); edUI(); };
$('eCopy').onclick = async () => { const t = edSnap();
  try { await navigator.clipboard.writeText(t); toast(tr('Mapa copiado. Pégamelo en el chat para dejarlo fijo para todos.')); } catch (e) { prompt(tr('Copiar mapa'), t); } };
$('eReset').onclick = () => { if (!confirm(tr('¿Volver al mapa original? Se borran tus cambios en este celular.'))) return; try { localStorage.removeItem('ymapEd'); } catch (e) {} location.reload(); };
window.addEventListener('hashchange', () => { if (ED.on) { ED.on = false; ED.sel = null; edUI(); } });
edUI();

/* ---------- arranque ---------- */
$('ver').textContent = 'v' + VERSION + ' · ' + ALL.length + ' ' + tr('lugares');
applyLang();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();

