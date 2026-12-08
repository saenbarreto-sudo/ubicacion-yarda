/* Ubicación en la Yarda */
(function () {
'use strict';
const VERSION = '2.12.0';
const Y = window.YARD, $ = id => document.getElementById(id);
const AC = { A: '#C93B3B', B: '#23804A', C: '#2F6FD6', D: '#F0B323', E: '#8E44C0', F: '#0F7A7A', G: '#B8561A', Privado: '#5C6B7A' };
const ink = a => a === 'D' ? '#0F2A44' : '#FFFFFF';
const NAVY = '#0F2A44', YEL = '#FFC727';

/* ---------- idioma ---------- */
const EN = {
  "🔒 Admin": "🔒 Admin", "🔓 Salir de admin": "🔓 Exit admin", "¿Salir de admin en este celular?": "Exit admin on this phone?", "Saliste de admin.": "You left admin mode.", "PIN de administrador": "Admin PIN", "PIN incorrecto.": "Wrong PIN.", "Eres admin: ya puedes editar el mapa.": "You are admin: you can now edit the map.",
  "Bahías de": "Bays of", "Cargador DC": "DC charger", "Cargador AC": "AC charger", "Despacho": "Dispatch", "Oficina": "Office", "Common room": "Common room", "Baños": "Toilets", "Entrada": "Entrance", "Prohibido pasar": "No entry", "Extintor": "Fire extinguisher", "Ícono": "Icon", "Bloque de cargadores": "Charger block", "¿Cuántos cargadores y de qué tipo? (ej. 14 DC)": "How many chargers and what type? (e.g. 14 DC)", "Empieza en": "Starts at", "¿En qué número empieza este tramo de": "Which number does this section start at for", "Déjalo vacío para repartir solo.": "Leave it empty to share out automatically.", "¿Qué significa?": "What does it mean?", "Cargadores": "Chargers", "Leyenda": "Legend", "Calle": "Street", "Fila": "Row", "Números de posición": "Position numbers", "¿Cuántas posiciones tiene": "How many positions does", "Escribe 20 para 1 al 20, o 20-1 si el 1 está del otro lado.": "Type 20 for 1 to 20, or 20-1 if number 1 is at the other end.", "Escríbelo así: 20 o 20-1": "Write it like this: 20 or 20-1", "Al quitar posiciones se borran sus bahías.": "Removing positions also removes their bays.", "Voltear números": "Flip numbers", "El 1 ahora está a la": "Number 1 is now on the", "El 1 ahora está": "Number 1 is now at the", "Escribe solo el número, ej. 20": "Just type the number, e.g. 20", "atrás": "back", "pasillo": "aisle", "existe": "exists", "borrada": "removed", "¿Quitar la última posición de": "Remove the last position of", "¿Quitar el fondo": "Remove depth", "de todas las posiciones de": "from every position of", "Fondo 1 cambió de lado. Míralo en el mapa.": "Depth 1 moved to the other side. Check it on the map.", "Nombre de la fila nueva (ej. E09)": "Name of the new row (e.g. E09)", "El nombre debe ser una letra de la A a la G y dos números, ej. E09.": "The name must be a letter from A to G and two numbers, e.g. E09.", "Esa fila ya existe en el mapa.": "That row is already on the map.", "estaba borrada. ¿La vuelvo a poner aquí?": "was removed. Put it back here?", "¿Cuántas posiciones tiene?": "How many positions does it have?", "¿Cuántos carros de fondo?": "How many cars deep?", "creada. Arrástrala a su lugar.": "created. Drag it into place.", "¿Borrar la fila": "Delete row", "Era una fila nueva: se borra con todas sus bahías.": "It was a new row: it is deleted with all its bays.", "no hay bahías.": "there are no bays.", "Fila nueva (con bahías)": "New row (with bays)", "Toca una bahía para quitarla o ponerla. Toca el número de arriba para toda la posición.": "Tap a bay to remove it or put it back. Tap the number on top for the whole position.", "Cambiar lado del fondo 1": "Switch side of depth 1",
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
  'Áreas': 'Areas', 'Mi ubicación': 'My location', 'Calibrar GPS': 'Calibrate GPS', '¿CÓMO LLEGO?': 'HOW DO I GET THERE?', 'Dejar de seguir': 'Stop following', 'Buscando tu ubicación…': 'Finding your location…', 'Activa la ubicación para Safari en Ajustes > Privacidad > Localización.': 'Turn on location for Safari in Settings > Privacy > Location Services.', 'Primero hay que calibrar el GPS con 2 esquinas de la yarda.': 'First the GPS must be calibrated with 2 corners of the yard.', 'Estás a': 'You are', 'del carro': 'from the car', 'Sigue la línea azul hasta el punto amarillo.': 'Follow the blue line to the yellow dot.', 'Tú (punto azul)': 'You (blue dot)', 'Parece que no estás en la yarda.': 'It looks like you are not in the yard.', 'precisión': 'accuracy', 'CALIBRAR': 'CALIBRATE', 'Párate en una esquina que reconozcas y toca ese mismo lugar en el mapa.': 'Stand at a corner you recognise and tap that same spot on the map.', 'Leyendo el GPS… quédate quieto.': 'Reading GPS… stay still.', 'Punto guardado': 'Point saved', 'Ve a otra esquina lejos de aquí y repite. Con 2 ya funciona; 3 es mejor.': 'Go to another corner far from here and repeat. 2 is enough; 3 is better.', 'No se pudo leer el GPS. Sal a un lugar abierto e inténtalo otra vez.': 'Could not read the GPS. Go to an open spot and try again.', 'Terminar': 'Done', 'Borrar calibración': 'Clear calibration', 'Copiar calibración': 'Copy calibration', 'Calibración copiada. Mándamela para dejarla fija en la app.': 'Calibration copied. Send it to me to make it permanent in the app.', 'puntos': 'points', 'GPS listo': 'GPS ready', 'GPS sin calibrar': 'GPS not calibrated', '¿Borrar la calibración de este celular?': 'Clear the calibration on this phone?', 'GPS débil': 'Weak GPS', 'Calle (carros y personas)': 'Street (cars and people)', 'Separación (no se pasa)': "Divider (can't cross)", 'Ver la fila': 'See the row', 'Editar mapa': 'Edit map', 'Toca una fila o una calle para moverla.': 'Tap a row or a street to move it.', 'Paso': 'Step', 'calle': 'street', 'Calle': 'Street', 'Posición 1': 'Position 1', 'izquierda': 'left', 'derecha': 'right', 'arriba': 'top', 'abajo': 'bottom', 'Es fila': 'Make it a row', 'Es calle': 'Make it a street', 'Los cambios se guardan solo en este celular.': 'Changes are saved on this phone only.', 'Mapa copiado. Pégamelo en el chat para dejarlo fijo para todos.': 'Map copied. Paste it to me in the chat to make it permanent for everyone.', 'Copiar mapa': 'Copy map', '¿Volver al mapa original? Se borran tus cambios en este celular.': 'Go back to the original map? Your changes on this phone will be deleted.', 'EDITAR MAPA': 'EDIT MAP', 'Ancho': 'Width', 'Alto': 'Height', 'Girar': 'Rotate', 'Pos. 1 al otro lado': 'Pos. 1 to other end', 'Borrar calle': 'Delete street', 'Nueva calle': 'New street', 'Deshacer': 'Undo', 'Volver al original': 'Back to original', 'Mover': 'Move', 'Copiar': 'Copy', 'Nombre de la copia (ej. A30)': 'Name for the copy (e.g. A30)', 'Copia lista. Arrástrala a su lugar.': 'Copy made. Drag it into place.', 'CERRADA': 'CLOSED', 'Arbusto': 'Bush / hedge', 'Vía cerrada': 'Closed road', 'tramo': 'section', 'Tramo': 'Section', 'Arrastra el tramo nuevo a su lugar. Las posiciones se reparten según el largo de cada tramo.': 'Drag the new section into place. Positions are shared out by the length of each section.', '¿Quitar la fila': 'Remove row', 'del mapa? Si alguien busca ese código, le saldrá que ya no está en el mapa.': 'from the map? Anyone who searches that code will be told it is no longer on the map.', 'No hay filas borradas.': 'There are no removed rows.', '¿Volver a poner estas filas en el mapa?': 'Put these rows back on the map?', 'Esta fila ya no está en el mapa.': 'This row is no longer on the map.', 'Recuperar filas borradas': 'Restore removed rows', 'Pon el dedo donde empieza la calle y arrástralo hasta donde termina.': 'Put your finger where the street starts and drag to where it ends.', 'Toca el mapa donde lo quieres poner.': 'Tap the map where you want it.', 'Toca algo para moverlo. Toca + para agregar.': 'Tap something to move it. Tap + to add.', 'Fila': 'Row', 'Nombre del edificio u oficina (ej. Oficina 2)': 'Name of the building or office (e.g. Office 2)', 'Nombre de la zona (puede quedar vacío)': 'Zone name (can be empty)', 'Imán': 'Magnet', 'sí': 'on', 'no': 'off', 'Ajuste fino': 'Fine adjust', 'Agregar': 'Add', 'Oficina o edificio': 'Office or building', 'Zona': 'Zone', 'Cancelar': 'Cancel', 'Listo': 'Done', 'Más': 'More', 'Girar': 'Rotate', 'Pos. 1': 'Pos. 1', 'Nombre': 'Name', 'Texto': 'Text', 'automático': 'automatic', 'acostado': 'horizontal', 'parado': 'vertical', 'Color': 'Colour', 'Borrar': 'Delete', 'Nuevo edificio': 'New building', 'Nombre del edificio o zona (ej. Oficina 2)': 'Name of the building or zone (e.g. Office 2)', 'Zona sin nombre': 'Unnamed zone', '¿Borrar esto del mapa?': 'Delete this from the map?', 'Toca una fila, calle o edificio para moverlo.': 'Tap a row, street or building to move it.',
  'y': 'and', 'Ubicación en la Yarda': 'Yard Locator', 'No encontrado': 'Not found', 'carros de fondo': 'cars deep', 'carro de fondo': 'car deep',
  "Íconos": "Icons", "Íconos en": "Icons in", "Esta fila no tiene íconos.": "This row has no icons.", "¿En qué posiciones de": "Which positions of", "ej.": "e.g.", "Escribe las posiciones, ej. 1-14": "Type the positions, e.g. 1-14", "Agregar un ícono dentro de la fila (luego escoges las posiciones):": "Add an icon inside the row (then pick the positions):", "posiciones": "positions",
  "Ajustes de admin": "Admin settings", "Ajustes": "Settings", "Guardar para todos": "Save for everyone", "Traer el mapa guardado": "Get the saved map", "Exportar archivo": "Export file", "Importar archivo": "Import file", "Cerrar": "Close", "Edificio": "Building", "Cerrada": "Closed", "Cargadores": "Chargers", "Fila": "Row",
  "Guardando…": "Saving…", "Mapa guardado para todos.": "Map saved for everyone.", "No se pudo guardar. Revisa la conexión.": "Could not save. Check the connection.", "Todavía no hay un mapa guardado para todos.": "There is no saved map for everyone yet.", "Ya tienes el mapa más nuevo.": "You already have the newest map.",
  "Hay un mapa nuevo guardado para todos. ¿Usarlo? Tus cambios sin guardar en este celular se reemplazan.": "There is a newer map saved for everyone. Use it? Your unsaved changes on this phone will be replaced.",
  "¿Guardar tu mapa para todos? Todos los celulares y computadores lo van a recibir.": "Save your map for everyone? Every phone and computer will get it.",
  "Tienes cambios sin guardar para todos.": "You have changes not saved for everyone.", "Tu mapa está igual al guardado para todos.": "Your map matches the one saved for everyone.", "Este mapa solo está en este equipo.": "This map is only on this device.",
  "No se pudo abrir el archivo (¿es de este mapa?).": "Could not open the file (is it from this map?).", "Mapa importado.": "Map imported.", "Archivo listo.": "File ready.", "No hay conexión.": "No connection.", "Divisor": "Divider", "Usar aquí": "Use here", "Hay una versión nueva · Toca para actualizar": "There is a new version · Tap to update", "El PIN no es válido o cambió. Entra otra vez como admin.": "The PIN is not valid or has changed. Log in as admin again.", "Otra vez": "Try again", "Listo": "Done", "¿Es esta la esquina donde estás?": "Is this the corner where you are?", "Punto": "Point", "toca la esquina donde estás": "tap the corner where you are", "Párate en una esquina que reconozcas. Mueve el mapa con el dedo y acerca con dos dedos hasta esa misma esquina, tócala y luego toca Usar aquí. Repite en otra esquina lejos. Con 2 funciona; 3 es mejor.": "Stand at a corner you recognise. Move the map with your finger and zoom with two fingers to that same corner, tap it, then tap Use here. Repeat at another corner far away. 2 works; 3 is better.", "Fondos por posiciones": "Depth by positions", "Posiciones y fondos. Ej.: 1-10=4, 11-15=3, 16-20=2": "Positions and depth. E.g.: 1-10=4, 11-15=3, 16-20=2", "No entendí:": "I did not understand:", "Esa fila tiene posiciones 1 a": "That row has positions 1 to", "Fondos entre 0 y 12": "Depth between 0 and 12", "Espalda con espalda": "Back to back", "Pon el dedo donde empieza el divisor y arrástralo hasta donde termina.": "Put your finger where the divider starts and drag to where it ends.", "Salir de admin": "Exit admin", "Se guarda en este equipo. Para pasarlo a todos: ⚙️ → Guardar para todos.": "Saved on this device. To share it with everyone: ⚙️ → Save for everyone.", "Entra con la contraseña del mapa otra vez para poder guardar.": "Enter the map password again to be able to save.",
};
let lang = 'es';
try { lang = localStorage.getItem('yl') || ((navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en'); } catch (e) {}
const tr = s => lang === 'en' && EN[s] !== undefined ? EN[s] : s;
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(n => { n.textContent = tr(n.dataset.t); });
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  $('back').setAttribute('aria-label', tr('Volver'));
  $('admBtn').textContent = localStorage.getItem('admin') === 'true' && localStorage.getItem('apin') ? tr('🔓 Salir de admin') : tr('🔒 Admin');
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
const ALL = []; function rebuildAll() { ALL.length = 0; for (const r in ROWS) ROWS[r].m.forEach((m, i) => { for (let k = 0; k < 32; k++) if ((m >> k) & 1) ALL.push(codeOf(r, i + 1, k + 1)); }); }
const ORIG = {}; for (const r in ROWS) ORIG[r] = JSON.stringify(ROWS[r]);
const GEO0 = new Set(Object.keys(Y.geo)); // filas como vienen del WMS (para saber qué cambió Sabik)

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
let HR = new Set(LD.hr || []); // filas que Sabik quitó del mapa
let XS = LD.xs || {}; // tramos extra de una fila (ej. A04 sigue después de la bahía de carga)
let FS = new Set(LD.fs || []); // filas donde el fondo 1 está del otro lado
let PI = LD.pi || { A04: [{ k: 'dc', a: 7, b: 20 }], A17: [{ k: 'ac', a: 4, b: 13 }] }; // íconos dentro de la fila, por posiciones
function applyRows(rm) { for (const k in ROWS) if (!ORIG[k]) { delete ROWS[k]; if (!rm || !rm[k]) delete G[k]; } for (const k in ORIG) ROWS[k] = JSON.parse(ORIG[k]); if (rm) for (const k in rm) ROWS[k] = JSON.parse(JSON.stringify(rm[k])); rebuildAll(); }
const rowsSnap = () => { const o = {}; for (const k in ROWS) if (ORIG[k] !== JSON.stringify(ROWS[k])) o[k] = ROWS[k]; return o; };
try { const e = JSON.parse(localStorage.getItem('ymapEd') || 'null'); if (e && e.geo && e.st) { for (const k in e.geo) if (G[k] || (e.rm && e.rm[k])) G[k] = e.geo[k]; applyRows(e.rm); FS = new Set(e.fs || []); LD.st = e.st; SR = new Set(e.sr || []); HR = new Set(e.hr || []); XS = e.xs || {}; if (e.pi) PI = e.pi; if (e.bx) LD.bx = e.bx; } } catch (e) {}
(function () { // C03 es su propia fila (8 x 1). Si este celular tenía C02 estirada encima de C03, se recorta.
  HR.delete('C03'); const a = G.C02, b = G.C03; if (!a || !b) return;
  if (a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] && a[1] + a[3] > b[1] + 4) a[3] = Math.max(8, b[1] - a[1]); })();
if (!ALL.length) rebuildAll();
/* Edificios y zonas (oficina, washing, dispatch, entrada, cargadores...). Se pueden mover, renombrar, borrar y crear. */
if (!LD.bx) LD.bx = [['priv', 'p', ''], ['ac', 'd', ''], ['dc', 'd', ''], ['wash', 'b', 'Washing'], ['dispatch', 'n', 'Dispatch'], ['common', 'w', 'Oficina'], ['entry', 'y', 'Entrada']].filter(a => LD[a[0]]).map(a => ({ b: LD[a[0]].slice(), s: a[1], t: a[2] }));
const STY = ['w', 'n', 'y', 'b', 'g', 'o', 'd', 'p', 'h', 'x'];
const ICN = { dc: ['⚡', 'Cargador DC'], ac: ['🔌', 'Cargador AC'], wash: ['🚿', 'Washing'], disp: ['🚚', 'Despacho'], off: ['🏢', 'Oficina'], com: ['☕', 'Common room'], wc: ['🚻', 'Baños'], ent: ['🚪', 'Entrada'], no: ['⛔', 'Prohibido pasar'], ext: ['🧯', 'Extintor'] };
const bxName = x => x.s === 'v' ? (x.t || tr('Espalda con espalda')) : x.s === 'i' ? (x.t || tr((ICN[x.k] || ['', ''])[1])) : x.s === 'z' ? '⚡ ' + (x.t || tr('Cargadores')) : (tr(x.t) || '');
/* Nombre dentro de su caja: parte en renglones, achica la letra y gira si así cabe mejor. lr: undefined = automático, 0 = acostado, 90 = parado */
function fitLabel(txt, X, Y, W, H, lr, maxF) {
  const words = String(txt).split(/\s+/).filter(Boolean); if (!words.length || W <= 2 || H <= 2) return null;
  const split = n => { if (n === 1) return [words.join(' ')]; const tot = words.join(' ').length, L = []; let cur = '';
    for (const w of words) { const nx = cur ? cur + ' ' + w : w; if (cur && nx.length > tot / n + 1 && L.length < n - 1) { L.push(cur); cur = w; } else cur = nx; } L.push(cur); return L; };
  const best = (w, h) => { let r = null; for (let n = 1; n <= Math.min(3, words.length); n++) { const L = split(n), m = Math.max(...L.map(s => s.length));
      const f = Math.min(maxF, (h * 0.86) / (L.length * 1.12), (w * 0.9) / (m * 0.62)); if (!r || f > r.f + 0.3) r = { f, L }; } return r; };
  const a = best(W, H), b = best(H, W); let rot = lr === 90 ? 90 : lr === 0 ? 0 : (b.f > a.f * 1.15 ? 90 : 0); const r = rot ? b : a;
  return { f: Math.max(4, r.f), L: r.L, rot, cx: X + W / 2, cy: Y + H / 2 }; }
function labelSvg(o, fill, extra) { if (!o) return ''; const lh = o.f * 1.12, y0 = o.cy - (o.L.length - 1) * lh / 2;
  return '<text x="' + o.cx + '" y="' + y0 + '" font-size="' + o.f.toFixed(1) + '" font-weight="800" fill="' + fill + '" text-anchor="middle" dominant-baseline="central" font-family="system-ui,sans-serif"' + (o.rot ? ' transform="rotate(-90 ' + o.cx + ' ' + o.cy + ')"' : '') + (extra || '') + '>'
    + o.L.map((s, k) => '<tspan x="' + o.cx + '" y="' + (y0 + k * lh) + '">' + esc(s) + '</tspan>').join('') + '</text>'; }
function bxSvg(x, i, edit) { const [bx, by, bw, bh] = x.b, st = x.s; let s = '<g' + (edit ? ' data-bx="' + i + '"' : '') + (st === 'i' || st === 'z' || st === 'v' ? ' data-tip="' + esc(bxName(x)) + '" style="cursor:pointer"' : '') + '>';
  if (st === 'i') { const R = Math.min(bw, bh) / 2, cx = bx + bw / 2, cy = by + bh / 2; // ícono redondo
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#fff" stroke="' + NAVY + '" stroke-width="' + Math.max(1.5, R * 0.14) + '"/><text x="' + cx + '" y="' + (cy + R * 0.05) + '" font-size="' + R * 1.15 + '" text-anchor="middle" dominant-baseline="central">' + (ICN[x.k] || ['?'])[0] + '</text></g>'; }
  if (st === 'z') { const hor = bw >= bh, f = Math.max(7, Math.min(13, (hor ? bh : bw) * 0.5)); // bloque de cargadores
    return s + '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="3" fill="url(#hz)" stroke="' + NAVY + '" stroke-width="2"/><text x="' + (bx + bw / 2) + '" y="' + (by + bh / 2) + '" font-size="' + f + '" font-weight="900" fill="' + NAVY + '" text-anchor="middle" dominant-baseline="central" font-family="system-ui,sans-serif"' + (hor ? '' : ' transform="rotate(-90 ' + (bx + bw / 2) + ' ' + (by + bh / 2) + ')"') + ' paint-order="stroke" stroke="#FFE9A3" stroke-width="' + f * 0.25 + '">' + esc(bxName(x)) + '</text></g>'; }
  if (st === 'p') s += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="6" fill="none" stroke="' + NAVY + '" stroke-width="3" stroke-dasharray="8 5"/>';
  else if (st === 'h') { // arbusto: matas de hojas (cada mata = varios lóbulos redondos)
    const hor = bw >= bh, T = Math.min(bw, bh), L = Math.max(bw, bh), n = Math.max(1, Math.round(L / (T * 0.75))), sp = L / n, P = [];
    for (let k = 0; k < n; k++) { const a = (k + 0.5) * sp, o = (k % 2 ? 1 : -1) * T * 0.05; P.push([hor ? bx + a : bx + bw / 2 + o, hor ? by + bh / 2 + o : by + a, T * (k % 3 === 1 ? 0.52 : 0.58), k]); }
    const lob = (cx, cy, r, k) => { const o = [[cx, cy, r * 0.62]]; for (let j = 0; j < 7; j++) { const t = j * 2 * Math.PI / 7 + k * 0.7; o.push([cx + Math.cos(t) * r * 0.48, cy + Math.sin(t) * r * 0.48, r * (j % 2 ? 0.42 : 0.47)]); } return o; };
    const C = (x, y, r, f) => '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + f + '"/>';
    P.forEach(([cx, cy, r, k]) => lob(cx, cy, r, k).forEach(([x, y, rr]) => { s += C(x, y, rr + T * 0.06, '#2C5A27'); }));
    P.forEach(([cx, cy, r, k]) => lob(cx, cy, r, k).forEach(([x, y, rr]) => { s += C(x, y, rr, '#4A8F40'); }));
    P.forEach(([cx, cy, r]) => { s += C(cx + r * 0.2, cy + r * 0.25, r * 0.38, '#3B7A33') + C(cx - r * 0.35, cy - r * 0.3, r * 0.2, '#76BF66') + C(cx + r * 0.1, cy - r * 0.42, r * 0.15, '#76BF66') + C(cx - r * 0.5, cy + r * 0.05, r * 0.13, '#76BF66'); });
    x.c = '#fff'; }
  else if (st === 'v') { // divisor entre filas espalda con espalda: muro de bloques
    const hor = bw >= bh, T = Math.min(bw, bh), L = Math.max(bw, bh), n = Math.max(1, Math.round(L / Math.max(4, T * 2.4))), g = Math.max(0.5, T * 0.16);
    s += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" fill="#9AA5B1"/>';
    for (let k = 0; k < n; k++) { const a = k * L / n + g, l = L / n - 2 * g;
      s += '<rect x="' + (hor ? bx + a : bx + g) + '" y="' + (hor ? by + g : by + a) + '" width="' + (hor ? l : T - 2 * g) + '" height="' + (hor ? T - 2 * g : l) + '" rx="' + T * 0.18 + '" fill="#D9DEE3" stroke="#6E7A86" stroke-width="' + Math.max(0.4, T * 0.1) + '"/>'; }
    x.c = NAVY; }
  else if (st === 'w') { // edificio: planta gris con sombra, ventanas y el ícono de edificio
    const hor = bw >= bh, T = Math.min(bw, bh), L = Math.max(bw, bh), sh = Math.max(2, T * 0.07), ww = T * 0.13, wh = T * 0.09, R = T * 0.19;
    s += '<rect x="' + (bx + sh) + '" y="' + (by + sh) + '" width="' + bw + '" height="' + bh + '" rx="2" fill="#000" fill-opacity="0.18"/><rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="2" fill="#DCE3EA" stroke="#5B6B7B" stroke-width="2"/>';
    const nw = Math.max(2, Math.floor((L - T * 0.24) / (T * 0.4))), m = T * 0.12;
    for (let k = 0; k < nw; k++) { const a = m + k * (L - 2 * m - ww) / (nw - 1);
      for (const e of [T * 0.1, T - T * 0.1 - wh]) s += '<rect x="' + (hor ? bx + a : bx + e) + '" y="' + (hor ? by + e : by + a) + '" width="' + (hor ? ww : wh) + '" height="' + (hor ? wh : ww) + '" fill="#B7C3CF"/>'; }
    const cx = hor ? bx + T * 0.3 : bx + bw / 2, cy = hor ? by + bh / 2 : by + T * 0.3, gw = R * 0.85, gh = R * 1.1;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#fff" stroke="' + NAVY + '" stroke-width="' + Math.max(1, R * 0.12) + '"/><rect x="' + (cx - gw / 2) + '" y="' + (cy - gh / 2) + '" width="' + gw + '" height="' + gh + '" fill="' + NAVY + '"/>';
    for (const a of [-0.22, 0.12]) for (const b of [-0.38, -0.08, 0.22]) s += '<rect x="' + (cx + a * R) + '" y="' + (cy + b * R) + '" width="' + R * 0.18 + '" height="' + R * 0.18 + '" fill="#fff"/>';
    x.c = NAVY; const pd = T * 0.06; x._lc = hor ? [cx + R + pd, by + pd, bx + bw - cx - R - 2 * pd, bh - 2 * pd] : [bx + pd, cy + R + pd, bw - 2 * pd, by + bh - cy - R - 2 * pd]; }
  else if (st === 'x') { const hor = bw >= bh; s += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" fill="#56616D" stroke="#C93B3B" stroke-width="3"/>'; // vía cerrada
    s += hor ? '<line x1="' + (bx + 4) + '" y1="' + (by + bh / 2) + '" x2="' + (bx + bw - 4) + '" y2="' + (by + bh / 2) + '" stroke="#C93B3B" stroke-width="3" stroke-dasharray="6 6"/>' : '<line x1="' + (bx + bw / 2) + '" y1="' + (by + 4) + '" x2="' + (bx + bw / 2) + '" y2="' + (by + bh - 4) + '" stroke="#C93B3B" stroke-width="3" stroke-dasharray="6 6"/>';
    s += '<text x="' + (bx + bw / 2) + '" y="' + (by + bh / 2) + '" font-size="' + Math.max(7, Math.min(11, Math.min(bw, bh) * 0.6)) + '" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="central" font-family="system-ui,sans-serif"' + (hor ? '' : ' transform="rotate(-90 ' + (bx + bw / 2) + ' ' + (by + bh / 2) + ')"') + '>' + esc(tr('CERRADA')) + '</text>'; }
  else if (st === 'd') s += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/>';
  else if (st === 'c') { const f = x.f || '#888', L = parseInt(f.slice(1, 3), 16) * 0.299 + parseInt(f.slice(3, 5), 16) * 0.587 + parseInt(f.slice(5, 7), 16) * 0.114; // copia de una fila: mismo color
    s += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="3" fill="' + f + '"/>'; x.c = L > 150 ? NAVY : '#fff'; }
  else { const C = { w: ['#fff', NAVY], n: [NAVY, '#fff'], y: [YEL, NAVY], b: ['#BFE3F2', NAVY], g: ['#9BD4A5', NAVY], o: ['#F6B26B', NAVY] }[st] || ['#fff', NAVY];
    s += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="4" fill="' + C[0] + '" stroke="' + NAVY + '" stroke-width="2"/>'; x.c = C[1]; }
  if (edit && (st === 'p' || st === 'd' || st === 'v')) s += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" fill="none" stroke="rgba(0,0,0,0.001)" stroke-width="12"/>';
  if (x.t && st !== 'v') { const m = Math.min(4, Math.min(bw, bh) * 0.08), lc = st === 'w' && x._lc ? x._lc : [bx + m, by + m, bw - 2 * m, bh - 2 * m];
    s += labelSvg(fitLabel(tr(x.t), lc[0], lc[1], lc[2], lc[3], x.lr, st === 'w' ? 16 : 13), st === 'd' ? '#fff' : (x.c || NAVY)); }
  return s + '</g>'; }
const stRect = (b, i, sel) => { const [x, y, w, h] = b, hor = w >= h;
  return '<g' + (i != null ? ' data-st="' + i + '"' : '') + '><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#56616D"/>' +
    (hor ? '<line x1="' + (x + 4) + '" y1="' + (y + h / 2) + '" x2="' + (x + w - 4) + '" y2="' + (y + h / 2) + '"' : '<line x1="' + (x + w / 2) + '" y1="' + (y + 4) + '" x2="' + (x + w / 2) + '" y2="' + (y + h - 4) + '"') +
    ' stroke="#fff" stroke-width="1.6" stroke-dasharray="9 7"/></g>'; };
const pieces = r => G[r] ? [G[r], ...(XS[r] || [])] : [];
/* Cada fila se parte en bahías: posiciones a lo largo, fondos a lo ancho. */
function rowDir(r) { const g = G[r]; return ['x+', 'x-', 'y+', 'y-'].includes(g[4]) ? g[4] : (g[2] >= g[3] ? 'x+' : 'y+'); }
function cellsOf(r) {
  if (!G[r] || !ROWS[r]) return [];
  const d = rowDir(r), vert = d[0] === 'y', rev = d[1] === '-', N = nPos(r), F = fondoMax(r) || 1, P = pieces(r), flip = FS.has(r);
  const L = P.map(q => vert ? q[3] : q[2]), tot = L.reduce((a, b) => a + b, 0) || 1;
  const fl = L.map(l => Math.floor(N * l / tot)); let rem = N - fl.reduce((a, b) => a + b, 0);
  L.map((l, i) => [N * l / tot - fl[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (rem > 0) { fl[i]++; rem--; } });
  if (P.length > 1 && P.slice(1).every(q => q[4] > 0)) { const st = [1, ...P.slice(1).map(q => q[4])]; // cada tramo dice en qué número empieza
    st.forEach((a, i) => { fl[i] = Math.max(0, Math.min(N + 1, i + 1 < st.length ? st[i + 1] : N + 1) - a); }); }
  const out = []; let p = 1;
  P.forEach((q, k) => { const [x, y, w, h] = q, cnt = fl[k];
    for (let j = 0; j < cnt; j++, p++) { const t0 = j / cnt, t1 = (j + 1) / cnt;
      for (let f = 1; f <= F; f++) { const i = flip ? F - f : f - 1, a0 = i / F;
        const b = vert ? [x + a0 * w, rev ? y + h - t1 * h : y + t0 * h, w / F, h * (t1 - t0)] : [rev ? x + w - t1 * w : x + t0 * w, y + a0 * h, w * (t1 - t0), h / F];
        out.push({ p, f, k, b, on: has(r, p, f) }); } } });
  return out;
}
function dotXY(r, p, f) {
  const g = G[r]; if (!g) return null;
  if (!p) return [g[0] + g[2] / 2, g[1] + g[3] / 2];
  const cs = cellsOf(r).filter(c => c.p === p); if (!cs.length) return [g[0] + g[2] / 2, g[1] + g[3] / 2];
  const c = cs.find(c => c.f === f);
  if (c) return [c.b[0] + c.b[2] / 2, c.b[1] + c.b[3] / 2];
  const xs = cs.map(c => c.b[0] + c.b[2] / 2), ys = cs.map(c => c.b[1] + c.b[3] / 2);
  return [xs.reduce((a, b) => a + b) / xs.length, ys.reduce((a, b) => a + b) / ys.length];
}
const cellOf = (r, p, f) => (p && f && cellsOf(r).find(c => c.p === p && c.f === f)) || null;
function gridSvg(cs, k) { let s = '<g pointer-events="none">';
  for (const c of cs) { if (c.k !== k) continue; const [x, y, w, h] = c.b;
    s += c.on ? '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="0.7"/>'
      : '<rect x="' + (x + 0.6) + '" y="' + (y + 0.6) + '" width="' + Math.max(0, w - 1.2) + '" height="' + Math.max(0, h - 1.2) + '" fill="#C9D1D9" stroke="#6B7C8D" stroke-width="0.7" stroke-dasharray="2 1.5"/>'; }
  return s + '</g>'; }
const areaOf = r => ROWS[r] ? ROWS[r].a : (r === 'C03' ? 'C' : r[0]);
function svgMap(o) {
  o = o || {}; const hl = o.hl || '', hlSet = new Set(hl ? [hl] : []);
  const lab = o.labels !== false, fs = o.fs || 15, CC = {};
  const vb = o.vb || [0, 0, Y.W, Y.H];
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb.join(' ') + '"' + (o.w ? ' width="' + o.w + '" height="' + Math.round(o.w * vb[3] / vb[2]) + '"' : '') + ' role="img" aria-label="' + esc(o.aria || tr('Mapa de la yarda')) + '">';
  s += '<defs><pattern id="hz" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="8" fill="#F7C727"/><rect x="4" width="4" height="8" fill="#FFE27A"/></pattern></defs>';
  s += '<rect x="0" y="0" width="' + Y.W + '" height="' + Y.H + '" fill="#C9D1D9"/>';
  // parqueadero privado
  LD.bx.forEach((x, i) => { if (x.s === 'p') s += bxSvg(x, i, o.edit); });
  LD.st.forEach((b, i) => { s += stRect(b, o.edit ? i : null); });
  for (const r in G) {
    if (HR.has(r)) continue;
    const [x, y, w, h] = G[r], a = areaOf(r), of = ROWS[r] && ROWS[r].t === 'O', on = hlSet.has(r), dim = hl && !on;
    if (SR.has(r)) { const hor = w >= h, b = hor ? [x, y + h / 2 - SW / 2, w, SW] : [x + w / 2 - SW / 2, y, SW, h];
      s += '<g data-row="' + r + '"' + (dim ? ' opacity="0.45"' : '') + '>' + stRect(b) + (o.edit ? '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="3 3"/>' : '') + '</g>'; continue; }
    const fill = of ? '#EEF1F4' : AC[a] || '#888';
    s += '<g data-row="' + r + '" style="cursor:pointer"' + (dim ? ' opacity="0.45"' : '') + '>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + fill + '"' + (of ? ' stroke="#6B7C8D" stroke-width="1.5" stroke-dasharray="5 3"' : '') + '/>';
    if (!of && o.grid !== false) { CC[r] = CC[r] || cellsOf(r); s += gridSvg(CC[r], 0); }
    if (lab) { const vert = h > w * 1.6, txt = r === 'G09' ? 'G09 PRIVADO' : r, col = of ? '#4A5A6A' : ink(a), f = Math.min(fs, (vert ? w : h) * 0.8);
      if (f >= 7) s += '<text x="' + (x + w / 2) + '" y="' + (y + h / 2) + '" font-size="' + f + '" font-weight="800" fill="' + col + '" text-anchor="middle" dominant-baseline="central"' + (vert ? ' transform="rotate(-90 ' + (x + w / 2) + ' ' + (y + h / 2) + ')"' : '') + ' font-family="system-ui,sans-serif">' + esc(txt) + '</text>'; }
    s += '</g>';
  }
  const box = (b, fill, txt, col, f) => '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="4" fill="' + fill + '" stroke="' + NAVY + '" stroke-width="2"/>' + (lab ? '<text x="' + (b[0] + b[2] / 2) + '" y="' + (b[1] + b[3] / 2) + '" font-size="' + f + '" font-weight="800" fill="' + col + '" text-anchor="middle" dominant-baseline="central" font-family="system-ui,sans-serif">' + esc(txt) + '</text>' : '');
  for (const r in XS) { if (!G[r] || HR.has(r)) continue; const a = areaOf(r), on = hlSet.has(r), dim = hl && !on, lab2 = lab;
    XS[r].forEach((q, i) => { const [x, y, w, h] = q, vert = h > w * 1.6, f = Math.min(fs, (vert ? w : h) * 0.8);
      s += '<g data-' + (o.edit ? 'seg="' + r + ':' + i : 'row="' + r) + '" style="cursor:pointer"' + (dim ? ' opacity="0.45"' : '') + '><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + (AC[a] || '#888') + '"/>';
      if (!(ROWS[r] && ROWS[r].t === 'O') && o.grid !== false) { CC[r] = CC[r] || cellsOf(r); s += gridSvg(CC[r], i + 1); }
      if (lab2 && f >= 7) s += '<text x="' + (x + w / 2) + '" y="' + (y + h / 2) + '" font-size="' + f + '" font-weight="800" fill="' + ink(a) + '" text-anchor="middle" dominant-baseline="central"' + (vert ? ' transform="rotate(-90 ' + (x + w / 2) + ' ' + (y + h / 2) + ')"' : '') + ' font-family="system-ui,sans-serif">' + esc(r) + '</text>';
      s += '</g>'; }); }
  if (o.nums && o.ppu) { const pu = o.ppu; // número de cada posición, solo cuando cabe en la pantalla
    for (const r in G) { if (HR.has(r) || SR.has(r) || !ROWS[r] || ROWS[r].t === 'O') continue;
      const cs = CC[r] || (CC[r] = cellsOf(r)); if (!cs.length) continue; const vert = rowDir(r)[0] === 'y', P = pieces(r), dim = hl && !hlSet.has(r), by = {};
      for (const c of cs) (by[c.p] = by[c.p] || []).push(c);
      for (const p in by) { const g = by[p], b0 = g[0].b, len = (vert ? b0[3] : b0[2]) * pu, q = P[g[0].k] || P[0], cross = (vert ? q[2] : q[3]) * pu;
        if (len < 14 || cross < 18) continue; const fu = Math.min(12, len * 0.55, cross * 0.32) / pu;
        const cx = vert ? q[0] + q[2] - fu * 0.85 : b0[0] + b0[2] / 2, cy = vert ? b0[1] + b0[3] / 2 : q[1] + q[3] - fu * 0.8;
        s += '<text x="' + cx + '" y="' + cy + '" font-size="' + fu + '" font-weight="800" fill="#fff" fill-opacity="' + (dim ? 0.4 : 0.9) + '" stroke="rgba(0,0,0,0.35)" stroke-width="' + fu * 0.12 + '" paint-order="stroke" text-anchor="middle" dominant-baseline="central" font-family="system-ui,sans-serif" pointer-events="none">' + p + '</text>'; } } }
  for (const r in PI) { if (!G[r] || HR.has(r) || SR.has(r) || !ROWS[r]) continue; // íconos dentro de la fila (cargador, washing…)
    const cs = CC[r] || (CC[r] = cellsOf(r)), vert = rowDir(r)[0] === 'y', dim = hl && !hlSet.has(r);
    for (const z of PI[r]) { const ic = ICN[z.k]; if (!ic) continue;
      for (let p = z.a; p <= z.b; p++) { const g = cs.filter(c => c.p === p); if (!g.length) continue;
        const x0 = Math.min(...g.map(c => c.b[0])), y0 = Math.min(...g.map(c => c.b[1])), x1 = Math.max(...g.map(c => c.b[0] + c.b[2])), y1 = Math.max(...g.map(c => c.b[1] + c.b[3]));
        const len = vert ? y1 - y0 : x1 - x0, cr = vert ? x1 - x0 : y1 - y0, R = Math.min(len * 0.42, cr * 0.24), cx = vert ? x0 + cr * 0.3 : (x0 + x1) / 2, cy = vert ? (y0 + y1) / 2 : y0 + cr * 0.3;
        s += '<g' + (o.edit ? ' pointer-events="none"' : ' data-tip="' + esc(ic[0] + ' ' + tr(ic[1]) + ' · ' + r + ' ' + z.a + '–' + z.b) + '" style="cursor:pointer"') + (dim ? ' opacity="0.45"' : '') + '><circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#fff" fill-opacity="0.93"/><text x="' + cx + '" y="' + (cy + R * 0.05) + '" font-size="' + R * 1.25 + '" text-anchor="middle" dominant-baseline="central">' + ic[0] + '</text></g>'; } } }
  LD.bx.forEach((x, i) => { if (x.s !== 'p') s += bxSvg(x, i, o.edit); });
  if (o.me) { const m = o.me;
    if (o.dot) { const P = streetPath([m.x, m.y], o.dot); // por las calles; si no hay camino, línea recta
      s += routeSvg(P || [[m.x, m.y], o.dot]); }
    s += '<circle cx="' + m.x + '" cy="' + m.y + '" r="' + Math.max(14, m.r) + '" fill="#1D6FE8" fill-opacity="0.15" stroke="#1D6FE8" stroke-opacity="0.4"/>';
    s += '<circle cx="' + m.x + '" cy="' + m.y + '" r="10" fill="#1D6FE8" stroke="#fff" stroke-width="4"/>'; }
  if (o.cal) for (const c of o.cal) s += '<circle cx="' + c.x + '" cy="' + c.y + '" r="9" fill="#fff" stroke="#1D6FE8" stroke-width="4"/>';
  if (o.pend) { const [x, y] = o.pend; s += '<g pointer-events="none"><circle cx="' + x + '" cy="' + y + '" r="14" fill="#FFC727" fill-opacity="0.35" stroke="#0F2A44" stroke-width="2"/><line x1="' + (x - 22) + '" y1="' + y + '" x2="' + (x + 22) + '" y2="' + y + '" stroke="#0F2A44" stroke-width="2"/><line x1="' + x + '" y1="' + (y - 22) + '" x2="' + x + '" y2="' + (y + 22) + '" stroke="#0F2A44" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="2.5" fill="#C93B3B"/></g>'; } // esquina que tocaste, falta confirmar
  if (o.cell) { const [x, y, w, h] = o.cell.b; s += '<rect x="' + (x - 1.5) + '" y="' + (y - 1.5) + '" width="' + (w + 3) + '" height="' + (h + 3) + '" fill="' + YEL + '" fill-opacity="0.55" stroke="' + NAVY + '" stroke-width="2.5"/>'; }
  if (o.dot) { const [cx, cy] = o.dot, R = o.dotR || 12;
    s += '<circle class="pulse" cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + YEL + '" stroke-width="5"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="' + YEL + '" stroke="' + NAVY + '" stroke-width="4"/>'; }
  if (hl && G[hl] && lab) { const [x, y, w, h] = G[hl], ty = y > 40 ? y - 30 : y + h + 8, tw = hl.length * 14 + 20;
    s += '<rect x="' + (x + w / 2 - tw / 2) + '" y="' + ty + '" width="' + tw + '" height="24" rx="6" fill="' + NAVY + '"/><text x="' + (x + w / 2) + '" y="' + (ty + 12) + '" font-size="17" font-weight="900" fill="' + YEL + '" text-anchor="middle" dominant-baseline="central" font-family="system-ui,sans-serif">' + hl + '</text>'; }
  if (hl && G[hl]) for (const [x, y, w, h] of pieces(hl)) { s += '<rect x="' + (x - 3) + '" y="' + (y - 3) + '" width="' + (w + 6) + '" height="' + (h + 6) + '" rx="5" fill="none" stroke="' + YEL + '" stroke-width="5"/><rect x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="7" fill="none" stroke="' + NAVY + '" stroke-width="3"/>'; }
  if (o.place === 'st' || o.place === 'cl' || o.place === 'dv') s += '<rect id="edPrev" x="0" y="0" width="0" height="0" fill="#1D6FE8" fill-opacity="0.6"/>';
  if (o.sel) { const b = o.sel, r = o.hr || 8, sw = r / 4, P = 3 * sw;
    s += '<g id="edH"><rect x="' + (b[0] - P) + '" y="' + (b[1] - P) + '" width="' + (b[2] + 2 * P) + '" height="' + (b[3] + 2 * P) + '" fill="#1D6FE8" fill-opacity="0.12" stroke="#1D6FE8" stroke-width="' + sw + '" stroke-dasharray="' + 3 * sw + ' ' + 2 * sw + '"/>';
    const xs = { w: b[0] - P, c: b[0] + b[2] / 2, e: b[0] + b[2] + P }, ys = { n: b[1] - P, c: b[1] + b[3] / 2, s: b[1] + b[3] + P };
    const pu = o.ppu || 1, thinX = b[2] * pu < 44, thinY = b[3] * pu < 44, gap = r * 1.5; // en algo delgado las bolitas se separan para poder agarrarlas
    if (thinX) { xs.w -= gap; xs.e += gap; } if (thinY) { ys.n -= gap; ys.s += gap; }
    for (const [k, hx, hy] of [['nw', 'w', 'n'], ['n', 'c', 'n'], ['ne', 'e', 'n'], ['e', 'e', 'c'], ['se', 'e', 's'], ['s', 'c', 's'], ['sw', 'w', 's'], ['w', 'w', 'c']]) {
      if ((thinX || thinY) && k.length === 2) continue;
      s += '<circle data-h="' + k + '" cx="' + xs[hx] + '" cy="' + ys[hy] + '" r="' + r * 2 + '" fill="rgba(0,0,0,0.001)"/>';
      s += '<circle data-h="' + k + '" cx="' + xs[hx] + '" cy="' + ys[hy] + '" r="' + r + '" fill="#fff" stroke="#1D6FE8" stroke-width="' + sw * 1.4 + '"/>'; }
    s += '</g>'; }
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
  document.body.classList.toggle('mapfs', id === 'map'); // mapa en pantalla completa
  document.documentElement.style.setProperty('--hh', document.querySelector('header').offsetHeight + 'px');
  window.scrollTo(0, 0);
}
function go(h) { if (location.hash === h) route(); else location.hash = h; }
$('back').onclick = () => { const h = decodeURIComponent(location.hash || ''); go(/^#\/map\/?$/.test(h) ? '#/' : '#/map'); }; // Volver siempre lleva al mapa completo (y del mapa, al inicio)
window.addEventListener('hashchange', () => { try { sessionStorage.setItem('yNav', '1'); } catch (e) {} route(); });

function home() {
  show('home'); $('clr').hidden = !$('code').value;
  $('areas').innerHTML = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(a => '<button style="background:' + AC[a] + ';color:' + ink(a) + '" data-area="' + a + '" aria-label="' + esc(tr('Área') + ' ' + a) + '">' + a + '</button>').join('')
    + '<button class="priv" style="background:' + AC.Privado + '" data-area="Privado">' + esc(tr('PRIVADO')) + '<small>G09</small></button>';
}
function notes(r, p) {
  const out = [];
  if (r === 'G09') out.push(['red', tr('Parqueadero PRIVADO, afuera de la yarda.')]);
  if (ROWS[r].t === 'O') out.push(['', tr('Zona Over Flow.')]);
  (PI[r] || []).forEach(z => { if (p >= z.a && p <= z.b && ICN[z.k]) out.push(['', ICN[z.k][0] + ' ' + tr(ICN[z.k][1]) + ' · ' + tr('posiciones') + ' ' + z.a + '–' + z.b]); });
  if (r === 'A17' && !PI[r] && p >= 4 && p <= 13) out.push(['', tr('Puesto con cargador AC.')]);
  if (r === 'A04' && !PI[r] && p >= 7 && p <= 20) out.push(['', tr('Puesto con cargador DC (por confirmar).')]);
  if (r === 'A04' && p >= 21) out.push(['', tr('Carros almacenados (sin cargador).')]);
  if (r === 'A03' && p >= 14) out.push(['', tr('Junto a la washing station.')]);
  if (r === 'A01') out.push(['', tr('Fila pegada a la Dispatch Office.')]);
  if (r === 'A13') out.push(['', tr('Fila al lado de la entrada de la yarda.')]);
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
  const pt = dotXY(r, p, f), vb = cropFor(r, pt), cell = cellOf(r, p, f);
  if (HR.has(r)) { $('mini').innerHTML = '<p style="padding:16px;font-size:19px;font-weight:700">' + esc(tr('Esta fila ya no está en el mapa.')) + '</p>'; $('miniCap').textContent = ''; $('bigMap').onclick = () => go('#/map'); return; }
  $('mini').innerHTML = svgMap({ hl: r, dot: pt, cell, vb, fs: 16, dotR: 7, aria: tr('El punto amarillo es el carro') + ': ' + codeOf(r, p, f) });
  $('miniCap').textContent = tr('El punto amarillo es el carro');
  $('bigMap').onclick = () => go('#/map/' + codeOf(r, p, f));
}
function notFound(q) {
  show('nf', tr('No encontrado')); $('nCode').textContent = q.raw;
  let why;
  if (q.bad || !q.row) why = tr('Ese código no tiene el formato de la yarda.');
  else if (!ROWS[q.row]) why = tr('La fila') + ' ' + q.row + ' ' + tr('no existe.');
  else if (q.pos > nPos(q.row) || q.pos < 1) why = tr('La fila') + ' ' + q.row + ' ' + tr('solo tiene') + ' ' + nPos(q.row) + ' ' + tr('posiciones') + '.';
  else if (!fondos(q.row, q.pos).length) why = tr('En') + ' ' + codeOf(q.row, q.pos) + ' ' + tr('no hay bahías.');
  else why = tr('En') + ' ' + codeOf(q.row, q.pos) + ' ' + tr('solo hay fondo') + ' ' + fondos(q.row, q.pos).join(', ').replace(/, (\d+)$/, ' ' + tr('y') + ' $1') + '.';
  $('nWhy').innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C93B3B" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/></svg><span>' + esc(why) + '</span>';
  const sg = suggest(q);
  $('nSugW').hidden = !sg.length;
  $('nSug').innerHTML = sg.map(c => '<button data-go="' + c + '">' + c + '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>').join('');
  $('nMap').onclick = () => go('#/map' + (q.row && ROWS[q.row] ? '/' + q.row : ''));
}
let zoom = 1, mapTarget = null;
function mapScreen(arg) {
  let r = '', pt = null, cl = null, title = tr('Mapa de la yarda');
  if (arg) { const q = parse(arg); if (q && !q.bad && ROWS[q.row]) { r = q.row; if (q.pos && q.pos <= nPos(r)) { pt = dotXY(r, q.pos, q.fon); cl = cellOf(r, q.pos, q.fon); } title = q.pos ? codeOf(r, q.pos, q.fon) : r; } }
  show('map', title);
  mapTarget = { r, pt: pt || (r ? dotXY(r, 0) : null), dot: !!pt, cell: cl };
  $('mapHead').textContent = r ? (tr('Fila') + ' ' + r + ' · ' + nPos(r) + ' ' + tr('posiciones') + ' · ' + fondoMax(r) + ' ' + tr(fondoMax(r) === 1 ? 'carro de fondo' : 'carros de fondo')) : tr('Toca una fila para ver su nombre.');
  if (r && HR.has(r)) { $('mapHead').textContent = r + ': ' + tr('Esta fila ya no está en el mapa.'); mapTarget = { r: '', pt: null, dot: false }; r = ''; }
  zoom = r ? 2.2 : 1; drawFull(true); gpsUI();
  try { if (sessionStorage.getItem('yGo')) { sessionStorage.removeItem('yGo'); startTrack(true); } } catch (e) {}
  $('legend').innerHTML = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(a => '<span><i style="background:' + AC[a] + '"></i>' + a + '</span>').join('') + '<span><i style="background:' + AC.Privado + '"></i>G09</span><span><i style="background:#56616D;height:10px"></i>' + esc(tr('Calle (carros y personas)')) + '</span>';
}
function drawFull(center) {
  const box = $('full'), w = Math.round(box.clientWidth * zoom);
  if (ED.on) { const pu = w / Y.W; box.innerHTML = svgMap({ w, fs: 15, edit: true, sel: edBox(), hr: 13 / pu, ppu: pu, place: ED.place, nums: true });
    const el = selEl(); if (el) el.style.touchAction = 'none'; const hh = $('edH'); if (hh) hh.style.touchAction = 'none'; box.style.touchAction = ED.place ? 'none' : '';
    if (center) centerMap(); return; }
  box.innerHTML = svgMap({ hl: mapTarget.r, dot: mapTarget.dot ? mapTarget.pt : null, cell: mapTarget.cell, w, fs: 15, dotR: 8, me: GPS.me, cal: GPS.calibrating ? GPS.cal : null, pend: GPS.calibrating ? GPS.pend : null, nums: true, ppu: w / Y.W });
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
$('full').addEventListener('touchend', e => { if (pinch && e.touches.length < 2) { pinch = null; pinched = Date.now(); if (ED.on) { drawFull(false); edUI(); } } });
['gesturestart', 'gesturechange'].forEach(ev => $('full').addEventListener(ev, e => e.preventDefault()));
$('full').addEventListener('wheel', e => {
  if (!e.ctrlKey) return; e.preventDefault();
  const r = $('full').getBoundingClientRect(); setZoom(zoom * Math.exp(-e.deltaY / 150), e.clientX - r.left, e.clientY - r.top);
}, { passive: false });
$('zIn').onclick = () => setZoom(zoom * 1.5);
$('zOut').onclick = () => setZoom(zoom / 1.5);
$('zC').onclick = () => { zoom = mapTarget.r ? 2.2 : 1; sizeSvg(); centerMap(); };
$('full').addEventListener('click', e => { if (Date.now() - pinched < 400) return; if (ED.on) return edTap(e); if (GPS.calibrating) return calTap(e); const tp = e.target.closest('[data-tip]'); if (tp) { toast(tp.dataset.tip); return; } const g = e.target.closest('[data-row]'); if (g) go('#/map/' + g.dataset.row); });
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
const clrUI = () => { $('clr').hidden = !$('code').value; };
$('code').addEventListener('input', clrUI);
$('clr').onclick = () => { $('code').value = ''; clrUI(); $('code').focus(); };
document.body.addEventListener('click', e => {
  const b = e.target.closest('[data-area],[data-go]'); if (!b) return;
  if (b.dataset.area) go('#/area/' + b.dataset.area);
  else { const g = b.dataset.go; go(g.startsWith('#') ? g : '#/c/' + g); }
});
$('seeMap').onclick = () => go('#/map');
$('again').onclick = () => { $('code').value = ''; clrUI(); go('#/'); setTimeout(() => $('code').focus(), 50); };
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
  $('gCal').hidden = true; // calibrar ahora está en ⚙️ (admin)
  $('calP').hidden = !GPS.calibrating; document.body.classList.toggle('calmode', GPS.calibrating);
  $('gInfo').textContent = GPS.calibrating ? '' : (GPS.fit ? tr('GPS listo') + ' · ' + GPS.cal.length + ' ' + tr('puntos') : tr('GPS sin calibrar'));
}
function meInfo() {
  const el = $('mapHead'); if (!GPS.me) return;
  const m = GPS.me, acc = Math.round(m.acc);
  if (m.x < -300 || m.y < -300 || m.x > Y.W + 300 || m.y > Y.H + 300) { el.textContent = tr('Parece que no estás en la yarda.'); return; }
  if (mapTarget && mapTarget.dot) { const P = streetPath([m.x, m.y], mapTarget.pt), d = Math.round((P ? pathLen(P) : Math.hypot(m.x - mapTarget.pt[0], m.y - mapTarget.pt[1])) / GPS.fit.s);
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
/* ---------- ruta por las calles (A* sobre una cuadrícula de las calles) ---------- */
const RT = { C: 4, key: '', g: null, w: 0, h: 0, last: null };
function walkGrid() { // se camina por todo lo que NO es fila, edificio, arbusto, vía cerrada o divisor; las calles cuestan menos
  const key = JSON.stringify([G, XS, LD.st, LD.bx.map(x => [x.s, x.b]), [...SR], [...HR]]);
  if (RT.key === key && RT.g) return RT;
  const C = RT.C, w = Math.ceil(Y.W / C), h = Math.ceil(Y.H / C), g = new Uint8Array(w * h).fill(1), st = new Uint8Array(w * h);
  const fill = (a, b, v, m) => { const x0 = Math.max(0, Math.floor(b[0] / C + m)), y0 = Math.max(0, Math.floor(b[1] / C + m)), x1 = Math.min(w - 1, Math.ceil((b[0] + b[2]) / C - 1 - m)), y1 = Math.min(h - 1, Math.ceil((b[1] + b[3]) / C - 1 - m)); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) a[y * w + x] = v; };
  for (const r in G) { if (HR.has(r) || SR.has(r)) continue; fill(g, G[r], 0, 0); (XS[r] || []).forEach(q => fill(g, q, 0, 0)); }
  LD.bx.forEach(x => { if ('wnybgohxvzc'.includes(x.s)) fill(g, x.b, 0, 0); });
  LD.st.forEach(b => { fill(g, b, 1, 0); fill(st, b, 1, 0); });
  SR.forEach(r => { const q = G[r]; if (!q || HR.has(r)) return; const [x, y, ww, hh] = q, hor = ww >= hh, b = hor ? [x, y + hh / 2 - SW / 2, ww, SW] : [x + ww / 2 - SW / 2, y, SW, hh]; fill(g, b, 1, 0); fill(st, b, 1, 0); });
  LD.bx.forEach(x => { if (x.s === 'x' || x.s === 'v') fill(g, x.b, 0, 0); });
  { // la yarda es cerrada: solo se camina por dentro (cerca de filas, calles, edificios o zonas), nunca por el borde de afuera
    const inn = new Uint8Array(w * h), M = 7, all = [];
    for (const r in G) { if (HR.has(r)) continue; all.push(G[r]); (XS[r] || []).forEach(q => all.push(q)); }
    LD.st.forEach(b => all.push(b)); LD.bx.forEach(x => { if (x.s !== 'i') all.push(x.b); });
    let X0 = 1e9, Y0 = 1e9, X1 = -1e9, Y1 = -1e9; all.forEach(b => { X0 = Math.min(X0, b[0]); Y0 = Math.min(Y0, b[1]); X1 = Math.max(X1, b[0] + b[2]); Y1 = Math.max(Y1, b[1] + b[3]); });
    all.forEach(b => fill(inn, [b[0] - M * C, b[1] - M * C, b[2] + 2 * M * C, b[3] + 2 * M * C], 1, 0));
    const bx0 = Math.floor(X0 / C), by0 = Math.floor(Y0 / C), bx1 = Math.ceil(X1 / C), by1 = Math.ceil(Y1 / C);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!inn[y * w + x] || x < bx0 || y < by0 || x > bx1 || y > by1) g[y * w + x] = 0; }
  const near = new Uint8Array(w * h); // qué tan pegado está a una fila (para ir por el centro del pasillo)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (!g[y * w + x]) continue; let d = 3;
    for (let k = 1; k <= 2 && d === 3; k++) for (let yy = y - k; yy <= y + k && d === 3; yy++) for (let xx = x - k; xx <= x + k; xx++) { if (xx < 0 || yy < 0 || xx >= w || yy >= h || !g[yy * w + xx]) { d = k; break; } }
    near[y * w + x] = d; }
  const cost = new Float32Array(w * h); for (let i = 0; i < w * h; i++) cost[i] = (st[i] ? 0.75 : 1) + (near[i] === 1 ? 1.2 : near[i] === 2 ? 0.35 : 0);
  Object.assign(RT, { key, g, cost, w, h, last: null }); return RT;
}
function nearWalk(R, p, maxR) { const cx = Math.floor(p[0] / R.C), cy = Math.floor(p[1] / R.C); let best = -1, bd = 1e9;
  for (let r = 0; r <= maxR && best < 0; r++) for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) {
    if (Math.max(Math.abs(x - cx), Math.abs(y - cy)) !== r || x < 0 || y < 0 || x >= R.w || y >= R.h || !R.g[y * R.w + x]) continue;
    const dd = (x - cx) ** 2 + (y - cy) ** 2; if (dd < bd) { bd = dd; best = y * R.w + x; } }
  return best; }
const pathLen = P => P.reduce((t, q, i) => i ? t + Math.hypot(q[0] - P[i - 1][0], q[1] - P[i - 1][1]) : 0, 0);
function streetPath(a, b) {
  const R = walkGrid(), C = R.C, w = R.w, g = R.g, cost = R.cost;
  const s = nearWalk(R, a, 60), t = nearWalk(R, b, 60); if (s < 0 || t < 0) return null;
  const k = s + ':' + t; if (R.last && R.last.k === k) return [a].concat(R.last.p, [b]);
  const N = w * R.h, gs = new Float32Array(N).fill(Infinity), from = new Int32Array(N).fill(-1), done = new Uint8Array(N);
  const tx = t % w, ty = (t / w) | 0, hh = i => { const dx = Math.abs(i % w - tx), dy = Math.abs(((i / w) | 0) - ty); return 0.75 * (Math.max(dx, dy) + 0.4142 * Math.min(dx, dy)); };
  const H = [], push = (i, f) => { H.push([f, i]); let c = H.length - 1; while (c) { const p = (c - 1) >> 1; if (H[p][0] <= H[c][0]) break; [H[p], H[c]] = [H[c], H[p]]; c = p; } };
  const pop = () => { const top = H[0], last = H.pop(); if (H.length) { H[0] = last; let c = 0; for (;;) { const l = 2 * c + 1, r = l + 1; let m = c; if (l < H.length && H[l][0] < H[m][0]) m = l; if (r < H.length && H[r][0] < H[m][0]) m = r; if (m === c) break; [H[m], H[c]] = [H[c], H[m]]; c = m; } } return top; };
  gs[s] = 0; push(s, hh(s)); let found = false, n = 0;
  while (H.length && n++ < 400000) { const [, i] = pop(); if (done[i]) continue; done[i] = 1; if (i === t) { found = true; break; }
    const x = i % w, y = (i / w) | 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= w || ny >= R.h) continue;
      const j = ny * w + nx; if (!g[j] || done[j]) continue; if (dx && dy && (!g[y * w + nx] || !g[ny * w + x])) continue; // no cortar esquinas
      const c = gs[i] + (dx && dy ? 1.4142 : 1) * cost[j]; if (c < gs[j]) { gs[j] = c; from[j] = i; push(j, c + hh(j)); } } }
  if (!found) return null;
  const cells = []; for (let i = t; i >= 0; i = from[i]) { cells.push(i); if (i === s) break; } cells.reverse();
  const free = (i, j) => { let x0 = i % w, y0 = (i / w) | 0; const x1 = j % w, y1 = (j / w) | 0, dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy;
    for (;;) { if (!g[y0 * w + x0]) return false; if (x0 === x1 && y0 === y1) return true; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } } };
  const keep = [cells[0]]; let k0 = 0; // quita los quiebres que no hacen falta
  while (k0 < cells.length - 1) { let j = k0 + 1; while (j + 1 < cells.length && free(cells[k0], cells[j + 1])) j++; keep.push(cells[j]); k0 = j; }
  const p = keep.map(i => [(i % w + 0.5) * C, (((i / w) | 0) + 0.5) * C]);
  R.last = { k, p }; return [a].concat(p, [b]);
}
function roundPath(P, rad) { // esquinas redondeadas, como en un mapa de celular
  let d = 'M' + P[0][0].toFixed(1) + ' ' + P[0][1].toFixed(1);
  for (let i = 1; i < P.length - 1; i++) { const a = P[i - 1], b = P[i], c = P[i + 1], l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), r = Math.min(rad, l1 / 2, l2 / 2);
    if (r < 1) { d += ' L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1); continue; }
    const p1 = [b[0] + (a[0] - b[0]) * r / l1, b[1] + (a[1] - b[1]) * r / l1], p2 = [b[0] + (c[0] - b[0]) * r / l2, b[1] + (c[1] - b[1]) * r / l2];
    d += ' L' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + ' Q' + b[0].toFixed(1) + ' ' + b[1].toFixed(1) + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1); }
  const z = P[P.length - 1]; return d + ' L' + z[0].toFixed(1) + ' ' + z[1].toFixed(1); }
function routeSvg(P) { const d = roundPath(P, 16), att = ' d="' + d + '" fill="none" stroke-linejoin="round" stroke-linecap="round"';
  return '<path' + att + ' stroke="#0B3D91" stroke-opacity="0.25" stroke-width="15"/>' // sombra suave
    + '<path' + att + ' stroke="#fff" stroke-width="12"/>' // borde blanco
    + '<path' + att + ' stroke="#1D6FE8" stroke-width="8"/>' // línea azul
    + '<path' + att + ' stroke="#fff" stroke-width="3.5" stroke-dasharray="0.1 16"><animate attributeName="stroke-dashoffset" from="16" to="0" dur="0.8s" repeatCount="indefinite"/></path>'; } // puntitos que avanzan hacia el carro
function fitBoth() {
  const a = GPS.me, b = mapTarget.pt, box = $('full');
  const dx = Math.abs(a.x - b[0]) + 120, dy = Math.abs(a.y - b[1]) + 120;
  zoom = Math.max(1, Math.min(6, Math.min(box.clientWidth / (dx * box.clientWidth / Y.W), box.clientHeight / (dy * box.clientWidth / Y.W))));
  drawFull(false); centerOn([(a.x + b[0]) / 2, (a.y + b[1]) / 2]);
}
$('gMe').onclick = () => { if (GPS.watch != null) stopTrack(); else startTrack(false); };
$('gCal').onclick = () => { GPS.calibrating = true; GPS.pend = null; $('calMore').hidden = true; calMsg(); drawFull(false); gpsUI(); };
$('calDone').onclick = () => { GPS.calibrating = false; GPS.pend = null; drawFull(false); gpsUI(); };
$('calClr').onclick = () => { if (!confirm(tr('¿Borrar la calibración de este celular?'))) return; GPS.cal = []; try { localStorage.removeItem('ycal'); } catch (e) {} fitCal(); stopTrack(); drawFull(false); gpsUI(); calMsg(); };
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
function calMsg() { const n = GPS.cal.length; $('calS').textContent = GPS.pend ? tr('¿Es esta la esquina donde estás?') : (n ? '✓ ' + n + ' ' + tr('puntos') + '. ' : '') + tr('Punto') + ' ' + (n + 1) + ': ' + tr('toca la esquina donde estás'); $('calOk').hidden = !GPS.pend; }
function calTap(e) { // solo marca; se guarda al tocar "Usar aquí"
  const svg = $('full').querySelector('svg'); if (!svg) return;
  const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const m = pt.matrixTransform(svg.getScreenCTM().inverse());
  const box = $('full'), sl = box.scrollLeft, st = box.scrollTop; GPS.pend = [m.x, m.y]; drawFull(false); box.scrollLeft = sl; box.scrollTop = st; calMsg(); }
$('calUse').onclick = async () => { if (!GPS.pend || !navigator.geolocation) return; const [x, y] = GPS.pend; $('calOk').hidden = true; $('calS').textContent = tr('Leyendo el GPS… quédate quieto.');
  try { const g = await readGPS(); GPS.cal.push({ lat: g.lat, lon: g.lon, x, y, acc: Math.round(g.acc) }); try { localStorage.setItem('ycal', JSON.stringify(GPS.cal)); } catch (z) {}
    GPS.pend = null; fitCal(); const box = $('full'), sl = box.scrollLeft, st = box.scrollTop; drawFull(false); box.scrollLeft = sl; box.scrollTop = st; calMsg(); toast(tr('Punto guardado') + ' (±' + Math.round(g.acc) + ' m)'); }
  catch (z) { $('calOk').hidden = false; $('calS').textContent = tr('No se pudo leer el GPS. Sal a un lugar abierto e inténtalo otra vez.'); } };
$('calNo').onclick = () => { GPS.pend = null; const box = $('full'), sl = box.scrollLeft, st = box.scrollTop; drawFull(false); box.scrollLeft = sl; box.scrollTop = st; calMsg(); };
$('calHelp').onclick = () => { $('calMore').hidden = !$('calMore').hidden; };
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
  stopScan(); $('cam').hidden = true; $('code').value = c; clrUI(); search(c);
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

/* ---------- Editar mapa: tocar, arrastrar y estirar con los dedos ---------- */
const ED = { on: false, sel: null, undo: [], drag: null, place: null, mag: true, fine: false, tapBlock: 0 };
const edSnap = () => JSON.stringify({ pi: PI, geo: G, rm: rowsSnap(), fs: [...FS], st: LD.st, sr: [...SR], hr: [...HR], xs: XS, bx: LD.bx.map(x => { const o = { b: x.b, s: x.s, t: x.t }; if (x.f) o.f = x.f; if (x.k) o.k = x.k; if (x.lr != null) o.lr = x.lr; return o; }) });
function edLoad(t) { const e = JSON.parse(t); for (const k in G) if (!GEO0.has(k) && !(e.rm && e.rm[k])) delete G[k]; for (const k in e.geo) G[k] = e.geo[k]; applyRows(e.rm); FS = new Set(e.fs || []); LD.st = e.st; SR = new Set(e.sr); HR = new Set(e.hr || []); XS = e.xs || {}; if (e.pi) PI = e.pi; if (e.bx) LD.bx = e.bx; }
function edSave() { try { localStorage.setItem('ymapEd', edSnap()); localStorage.setItem('ymapDirty', '1'); } catch (e) {} }
function edBox() { const s = ED.sel; if (!s) return null; return s.k === 'r' ? G[s.id] : s.k === 'p' ? (XS[s.id] || [])[s.i] : s.k === 'b' ? (LD.bx[s.i] || {}).b : LD.st[s.i]; }
function selEl() { const s = ED.sel; if (!s) return null; const f = $('full');
  if (s.k === 'p') return f.querySelector('[data-seg="' + s.id + ':' + s.i + '"]');
  return s.k === 'r' ? f.querySelector('[data-row="' + s.id + '"]') : f.querySelector(s.k === 'b' ? '[data-bx="' + s.i + '"]' : '[data-st="' + s.i + '"]'); }
const ppu = () => $('full').scrollWidth / Y.W; // pixeles de pantalla por unidad del mapa
function toPt(e) { const svg = $('full').querySelector('svg'), p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const m = p.matrixTransform(svg.getScreenCTM().inverse()); return [m.x, m.y]; }
function edName(s) { if (s.k === 'p') return s.id + ' · ' + tr('tramo') + ' ' + (s.i + 2); return s.k === 'r' ? s.id + (SR.has(s.id) ? ' (' + tr('calle') + ')' : '') : s.k === 'b' ? (bxName(LD.bx[s.i]) || tr('Zona sin nombre')) : tr('Calle') + ' ' + (s.i + 1); }
const DIRS = { 'x+': 'izquierda', 'x-': 'derecha', 'y+': 'arriba', 'y-': 'abajo' };
function edUI() {
  document.body.classList.toggle('edmode', ED.on);
  $('eBtn').hidden = true; $('gear').hidden = !ADM.on || ED.on;
  ['edTop', 'edBot'].forEach(i => $(i).hidden = !ED.on);
  const s = ED.sel, b = edBox();
  $('eUndo').disabled = !ED.undo.length;
  $('edHint').hidden = !ED.place;
  if (ED.place) $('edHint').textContent = ED.place === 'st' || ED.place === 'cl' || ED.place === 'dv' ? tr(ED.place === 'dv' ? 'Pon el dedo donde empieza el divisor y arrástralo hasta donde termina.' : 'Pon el dedo donde empieza la calle y arrástralo hasta donde termina.') : tr('Toca el mapa donde lo quieres poner.');
  $('edS').textContent = !ED.on ? '' : s && b ? edName(s) + ' · ' + Math.round(b[2]) + '×' + Math.round(b[3]) : tr('Toca algo para moverlo. Toca + para agregar.');
  $('edPad').hidden = !(ED.on && ED.fine && s);
  const bar = $('edBar'); bar.hidden = !(ED.on && s && !ED.drag);
  if (bar.hidden) return;
  const isR = s.k === 'r', isB = s.k === 'b', d = isR ? G[s.id][4] : '';
  $('tSeg').hidden = !isR; $('tIco').hidden = !(s && (s.k === 'r' || s.k === 'p') && ROWS[s.id] && !SR.has(s.id)); $('tBay').hidden = !isR || SR.has(s.id) || !ROWS[s.id]; $('tDel').hidden = false; $('tName').hidden = !isB; $('tTxt').hidden = !isB || !LD.bx[s.i].t || ['i', 'z', 'v', 'h', 'x'].includes(LD.bx[s.i].s); $('tCol').hidden = !isB || ['i', 'z', 'v', 'h', 'w'].includes(LD.bx[s.i].s); $('tStart').hidden = s.k !== 'p';
  $('tFlip').hidden = !isR || !DIRS[d]; $('tSR').hidden = !isR || !(ROWS[s.id] && ROWS[s.id].t === 'O');
  $('tSR').querySelector('b').textContent = isR && SR.has(s.id) ? tr('Fila') : tr('Calle');
  edBarPos();
}
function edBarPos() {
  const bar = $('edBar'), h = $('edH'); if (bar.hidden || !h) return;
  const r = h.getBoundingClientRect(), bw = bar.offsetWidth, bh = bar.offsetHeight, top0 = $('edTop').getBoundingClientRect().bottom + 6;
  let y = r.top - bh - 12; if (y < top0) y = r.bottom + 12; if (y + bh > innerHeight - 90) y = Math.max(top0, innerHeight - 90 - bh);
  bar.style.top = y + 'px'; bar.style.left = Math.max(6, Math.min(innerWidth - bw - 6, r.left + r.width / 2 - bw / 2)) + 'px';
}
function edDo(f) { ED.undo.push(edSnap()); if (ED.undo.length > 80) ED.undo.shift(); f(); edSave(); drawFull(false); edUI(); }
function edTap(e) {
  if (Date.now() - ED.tapBlock < 400 || ED.place) return;
  const t = e.target.closest('[data-h]') ? null : e.target.closest('[data-st],[data-row],[data-bx],[data-seg]');
  if (e.target.closest('#edH')) return;
  if (!t) ED.sel = null; else if (t.dataset.seg != null) { const [r, i] = t.dataset.seg.split(':'); ED.sel = { k: 'p', id: r, i: +i }; } else if (t.dataset.bx != null) ED.sel = { k: 'b', i: +t.dataset.bx }; else if (t.dataset.st != null) ED.sel = { k: 's', i: +t.dataset.st }; else ED.sel = { k: 'r', id: t.dataset.row };
  drawFull(false); edUI();
}
/* imán: pega un borde a los bordes de lo que está cerca */
function snapEdges(nb, skip, ax) { // ax 0 = x, 1 = y. devuelve el ajuste para el borde más cercano
  if (!ED.mag) return 0; const T = 10 / ppu(), o = 1 - ax; let best = T, adj = 0;
  const all = [...Object.keys(G).filter(k => !(skip.k === 'r' && skip.id === k)).map(k => G[k]), ...Object.keys(XS).flatMap(k => XS[k].filter((_, i) => !(skip.k === 'p' && skip.id === k && skip.i === i))), ...LD.st.filter((_, i) => !(skip.k === 's' && skip.i === i)), ...LD.bx.filter((_, i) => !(skip.k === 'b' && skip.i === i)).map(x => x.b)];
  for (const c of all) { if (c[o] > nb[o] + nb[o + 2] + 80 || c[o] + c[o + 2] < nb[o] - 80) continue;
    for (const ce of [c[ax], c[ax] + c[ax + 2]]) for (const me of [nb[ax], nb[ax] + nb[ax + 2]]) { const d = ce - me; if (Math.abs(d) < best) { best = Math.abs(d); adj = d; } } }
  return adj;
}
function snapOne(v, skip, ax, nb) { if (!ED.mag) return 0; const T = 10 / ppu(), o = 1 - ax; let best = T, adj = 0;
  const all = [...Object.keys(G).filter(k => !(skip.k === 'r' && skip.id === k)).map(k => G[k]), ...Object.keys(XS).flatMap(k => XS[k].filter((_, i) => !(skip.k === 'p' && skip.id === k && skip.i === i))), ...LD.st.filter((_, i) => !(skip.k === 's' && skip.i === i)), ...LD.bx.filter((_, i) => !(skip.k === 'b' && skip.i === i)).map(x => x.b)];
  for (const c of all) { if (c[o] > nb[o] + nb[o + 2] + 80 || c[o] + c[o + 2] < nb[o] - 80) continue; for (const ce of [c[ax], c[ax] + c[ax + 2]]) { const d = ce - v; if (Math.abs(d) < best) { best = Math.abs(d); adj = d; } } }
  return adj; }
function dragBox(p) {
  const D = ED.drag, b0 = D.b0, dx = p[0] - D.p0[0], dy = p[1] - D.p0[1];
  if (D.mode === 'move') { const nb = [b0[0] + dx, b0[1] + dy, b0[2], b0[3]]; nb[0] += snapEdges(nb, ED.sel, 0); nb[1] += snapEdges(nb, ED.sel, 1); return nb; }
  let [x, y, w, h] = b0; const hd = D.h, m = 6;
  if (hd.includes('e')) { w = Math.max(m, b0[2] + dx); w += snapOne(x + w, ED.sel, 0, [x, y, w, h]); }
  if (hd.includes('w')) { x = Math.min(b0[0] + b0[2] - m, b0[0] + dx); x += snapOne(x, ED.sel, 0, [x, y, w, h]); w = b0[0] + b0[2] - x; }
  if (hd.includes('s')) { h = Math.max(m, b0[3] + dy); h += snapOne(y + h, ED.sel, 1, [x, y, w, h]); }
  if (hd.includes('n')) { y = Math.min(b0[1] + b0[3] - m, b0[1] + dy); y += snapOne(y, ED.sel, 1, [x, y, w, h]); h = b0[1] + b0[3] - y; }
  return [x, y, w, h];
}
const fullEl = $('full');
fullEl.addEventListener('pointerdown', e => {
  if (!ED.on || pinch) return;
  if (ED.place) { e.preventDefault(); fullEl.setPointerCapture(e.pointerId); ED.drag = { mode: 'place', p0: toPt(e), id: e.pointerId, moved: false }; return; }
  if (!ED.sel) return;
  const h = e.target.closest('[data-h]'), el = selEl();
  if (!h && !(el && el.contains(e.target)) && !e.target.closest('#edH')) return;
  e.preventDefault(); fullEl.setPointerCapture(e.pointerId);
  ED.drag = { mode: h ? 'size' : 'move', h: h ? h.dataset.h : '', p0: toPt(e), b0: edBox().slice(0, 4), id: e.pointerId, moved: false, sx: e.clientX, sy: e.clientY };
  $('edBar').hidden = true;
});
fullEl.addEventListener('pointermove', e => {
  const D = ED.drag; if (!D || e.pointerId !== D.id) return;
  if (pinch) { ED.drag = null; drawFull(false); edUI(); return; }
  const p = toPt(e); if (Math.abs(e.clientX - (D.sx || 0)) + Math.abs(e.clientY - (D.sy || 0)) > 4 || D.mode === 'place') D.moved = true;
  if (D.mode === 'place') { if (ED.place !== 'st' && ED.place !== 'cl' && ED.place !== 'dv') return; const g = $('edPrev'), a = D.p0, hor = Math.abs(p[0] - a[0]) >= Math.abs(p[1] - a[1]), TW = ED.place === 'dv' ? 8 : SW;
    const b = hor ? [Math.min(a[0], p[0]), a[1] - TW / 2, Math.abs(p[0] - a[0]), TW] : [a[0] - TW / 2, Math.min(a[1], p[1]), TW, Math.abs(p[1] - a[1])];
    D.nb = b; if (g) { g.setAttribute('x', b[0]); g.setAttribute('y', b[1]); g.setAttribute('width', b[2]); g.setAttribute('height', b[3]); } return; }
  if (!D.moved) return;
  const nb = dragBox(p), b0 = D.b0, el = selEl(), hh = $('edH'); D.nb = nb;
  if (D.mode === 'move') { const t = 'translate(' + (nb[0] - b0[0]) + ' ' + (nb[1] - b0[1]) + ')'; if (el) el.setAttribute('transform', t); if (hh) hh.setAttribute('transform', t); }
  else { const sx = nb[2] / b0[2], sy = nb[3] / b0[3]; if (el) el.setAttribute('transform', 'matrix(' + sx + ' 0 0 ' + sy + ' ' + (nb[0] - b0[0] * sx) + ' ' + (nb[1] - b0[1] * sy) + ')'); if (hh) hh.style.display = 'none'; }
  $('edS').textContent = edName(ED.sel) + ' · ' + Math.round(nb[2]) + '×' + Math.round(nb[3]);
});
function edUp(e) {
  const D = ED.drag; if (!D || e.pointerId !== D.id) return; ED.drag = null; ED.tapBlock = Date.now();
  if (D.mode === 'place') { const kind = ED.place; ED.place = null; const p = D.p0;
    if (kind === 'st' || kind === 'cl' || kind === 'dv') { const TW = kind === 'dv' ? 8 : SW; let b = D.nb; if (!b || Math.max(b[2], b[3]) < 20) b = [p[0] - 75, p[1] - TW / 2, 150, TW];
      if (kind === 'dv') edDo(() => { LD.bx.push({ b: b.map(Math.round), s: 'v', t: '' }); ED.sel = { k: 'b', i: LD.bx.length - 1 }; });
      else if (kind === 'st') edDo(() => { LD.st.push(b.map(Math.round)); ED.sel = { k: 's', i: LD.st.length - 1 }; });
      else edDo(() => { LD.bx.push({ b: b.map(Math.round), s: 'x', t: '' }); ED.sel = { k: 'b', i: LD.bx.length - 1 }; }); return; }
    if (kind === 'row') { newRow(p); return; }
    if (kind.startsWith('ic:')) { edDo(() => { LD.bx.push({ b: [Math.round(p[0] - 12), Math.round(p[1] - 12), 24, 24], s: 'i', k: kind.slice(3), t: '' }); ED.sel = { k: 'b', i: LD.bx.length - 1 }; }); return; }
    if (kind === 'chg') { const n = prompt(tr('¿Cuántos cargadores y de qué tipo? (ej. 14 DC)'), ''); if (n == null) { drawFull(false); edUI(); return; }
      edDo(() => { LD.bx.push({ b: [Math.round(p[0] - 70), Math.round(p[1] - 16), 140, 32], s: 'z', t: n.trim().slice(0, 30) }); ED.sel = { k: 'b', i: LD.bx.length - 1 }; }); return; }
    if (kind === 'hd') { edDo(() => { LD.bx.push({ b: [Math.round(p[0] - 50), Math.round(p[1] - 8), 100, 16], s: 'h', t: '' }); ED.sel = { k: 'b', i: LD.bx.length - 1 }; }); return; }
    const n = prompt(kind === 'bx' ? tr('Nombre del edificio u oficina (ej. Oficina 2)') : tr('Nombre de la zona (puede quedar vacío)'), ''); if (n == null) { drawFull(false); edUI(); return; }
    const W = kind === 'bx' ? 90 : 140, H = kind === 'bx' ? 50 : 90;
    edDo(() => { LD.bx.push({ b: [Math.round(p[0] - W / 2), Math.round(p[1] - H / 2), W, H], s: kind === 'bx' ? 'w' : 'd', t: n.trim().slice(0, 30) }); ED.sel = { k: 'b', i: LD.bx.length - 1 }; }); return; }
  if (!D.moved || !D.nb) { drawFull(false); edUI(); return; }
  const nb = D.nb.map(v => Math.round(v));
  edDo(() => { const b = edBox(); for (let i = 0; i < 4; i++) b[i] = nb[i]; });
}
fullEl.addEventListener('touchstart', e => { // iPhone: que el dedo no mueva el mapa cuando arrastra algo
  if (!ED.on || e.touches.length !== 1) return; const t = e.target, el = selEl();
  if (ED.place || t.closest('#edH') || (el && el.contains(t))) e.preventDefault(); }, { passive: false });
fullEl.addEventListener('pointerup', edUp); fullEl.addEventListener('pointercancel', e => { if (ED.drag && e.pointerId === ED.drag.id) { ED.drag = null; drawFull(false); edUI(); } });
fullEl.addEventListener('scroll', () => { if (ED.on) edBarPos(); });
/* barra flotante */
$('tDel').onclick = () => { const s = ED.sel; if (!s) return;
  if (s.k === 'p') { edDo(() => { XS[s.id].splice(s.i, 1); if (!XS[s.id].length) delete XS[s.id]; ED.sel = null; }); return; }
  if (s.k === 'r') { if (!ORIG[s.id]) { if (!confirm(tr('¿Borrar la fila') + ' ' + s.id + '? ' + tr('Era una fila nueva: se borra con todas sus bahías.'))) return; edDo(() => { delete ROWS[s.id]; delete G[s.id]; delete XS[s.id]; FS.delete(s.id); rebuildAll(); ED.sel = null; }); return; }
    if (!confirm(tr('¿Quitar la fila') + ' ' + s.id + ' ' + tr('del mapa? Si alguien busca ese código, le saldrá que ya no está en el mapa.'))) return; edDo(() => { HR.add(s.id); ED.sel = null; }); return; }
  if (!confirm(tr('¿Borrar esto del mapa?'))) return; edDo(() => { (s.k === 'b' ? LD.bx : LD.st).splice(s.i, 1); ED.sel = null; }); };
$('tSeg').onclick = () => { const s = ED.sel; if (!s || s.k !== 'r') return; const g = G[s.id], hor = g[4] !== 'y+' && g[4] !== 'y-';
  edDo(() => { const list = XS[s.id] = XS[s.id] || []; const last = list.length ? list[list.length - 1] : g, rev = g[4] === 'x-' || g[4] === 'y-';
    const n = hor ? [rev ? last[0] - last[2] - 30 : last[0] + last[2] + 30, last[1], Math.round(last[2] / 2), last[3]] : [last[0], rev ? last[1] - last[3] - 30 : last[1] + last[3] + 30, last[2], Math.round(last[3] / 2)];
    list.push(n); ED.sel = { k: 'p', id: s.id, i: list.length - 1 }; });
  toast(tr('Arrastra el tramo nuevo a su lugar. Las posiciones se reparten según el largo de cada tramo.')); };
$('tDup').onclick = () => { const s = ED.sel; if (!s) return; const b = edBox(), off = 20, nb = [b[0] + off, b[1] + off, b[2], b[3]];
  if (s.k === 'r') { const n = prompt(tr('Nombre de la copia (ej. A30)'), s.id); if (n == null) return;
    edDo(() => { LD.bx.push({ b: nb, s: 'c', f: AC[areaOf(s.id)] || '#888', t: n.trim().slice(0, 30) }); ED.sel = { k: 'b', i: LD.bx.length - 1 }; }); }
  else if (s.k === 'b') edDo(() => { const x = LD.bx[s.i], c = { b: nb, s: x.s, t: x.t }; if (x.f) c.f = x.f; if (x.k) c.k = x.k; if (x.lr != null) c.lr = x.lr; LD.bx.push(c); ED.sel = { k: 'b', i: LD.bx.length - 1 }; });
  else if (s.k === 's') edDo(() => { LD.st.push(nb); ED.sel = { k: 's', i: LD.st.length - 1 }; });
  else if (s.k === 'p') edDo(() => { XS[s.id].push(nb); ED.sel = { k: 'p', id: s.id, i: XS[s.id].length - 1 }; });
  toast(tr('Copia lista. Arrástrala a su lugar.')); };
/* íconos, inicio de tramo y leyenda */
$('icG').innerHTML = Object.keys(ICN).map(k => '<button data-ic="' + k + '"><i>' + ICN[k][0] + '</i><span>' + esc(tr(ICN[k][1])) + '</span></button>').join('');
$('aIc').onclick = () => { $('edAddM').hidden = true; $('edIcM').hidden = false; };
$('icG').onclick = e => { const b = e.target.closest('[data-ic]'); if (!b) return; $('edIcM').hidden = true; ED.place = 'ic:' + b.dataset.ic; ED.sel = null; drawFull(false); edUI(); };
$('tStart').onclick = () => { const s = ED.sel; if (!s || s.k !== 'p') return; const q = XS[s.id][s.i], cur = (cellsOf(s.id).find(c => c.k === s.i + 1) || {}).p || '';
  const v = prompt(tr('¿En qué número empieza este tramo de') + ' ' + s.id + '? ' + tr('Déjalo vacío para repartir solo.'), q[4] || cur); if (v == null) return;
  const n = parseInt(v, 10); edDo(() => { if (n > 0) q[4] = n; else q.length = 4; }); };
function icoDraw() { const s = ED.sel, r = s && s.id; if (!r) return; const L = PI[r] || [];
  $('icoT').textContent = tr('Íconos en') + ' ' + r + ' · ' + nPos(r) + ' ' + tr('posiciones');
  $('icoNow').innerHTML = L.length ? L.map((z, i) => '<button data-icx="' + i + '"><i>' + (ICN[z.k] || ['?'])[0] + '</i><span>' + esc(tr((ICN[z.k] || ['', ''])[1])) + ' · ' + z.a + '–' + z.b + '</span><b style="margin-left:auto;color:#C93B3B">✕</b></button>').join('') : '<p class="bayH">' + esc(tr('Esta fila no tiene íconos.')) + '</p>';
  $('icoAdd').innerHTML = Object.keys(ICN).map(k => '<button data-ick="' + k + '"><i>' + ICN[k][0] + '</i><span>' + esc(tr(ICN[k][1])) + '</span></button>').join(''); }
$('tIco').onclick = () => { icoDraw(); $('icoM').hidden = false; };
$('icoM').addEventListener('click', e => { const s = ED.sel, r = s && s.id; if (!r) return;
  const x = e.target.closest('[data-icx]'), k = e.target.closest('[data-ick]');
  if (x) { edDo(() => { PI[r].splice(+x.dataset.icx, 1); if (!PI[r].length) delete PI[r]; }); icoDraw(); return; }
  if (k) { const N = nPos(r), v = prompt(tr('¿En qué posiciones de') + ' ' + r + '? (' + tr('ej.') + ' 1-14)', '1-' + N); if (v == null) return;
    const m = String(v).match(/(\d+)\s*(?:[-–a]|al|hasta)?\s*(\d+)?/i); if (!m) { toast(tr('Escribe las posiciones, ej. 1-14')); return; }
    let a = +m[1], b = +(m[2] || m[1]); if (a > b) [a, b] = [b, a]; a = Math.max(1, a); b = Math.min(N, b);
    edDo(() => { (PI[r] = PI[r] || []).push({ k: k.dataset.ick, a, b }); }); $('icoM').hidden = true; toast(ICN[k.dataset.ick][0] + ' ' + r + ' ' + a + '–' + b); } });
$('zLeg').onclick = () => { const seen = new Set(), L = [];
  for (const x of LD.bx) { const key = x.s === 'i' ? 'i:' + x.k : x.s; if (seen.has(key)) continue; seen.add(key);
    if (x.s === 'i' && ICN[x.k]) L.push([ICN[x.k][0], tr(ICN[x.k][1])]); else if (x.s === 'z') L.push(['⚡', tr('Bloque de cargadores')]); else if (x.s === 'h') L.push(['🌳', tr('Arbusto')]); else if (x.s === 'x') L.push(['🚧', tr('Vía cerrada')]); else if (x.s === 'v') L.push(['🧱', tr('Espalda con espalda')]); else if (x.s === 'w') L.push(['🏢', tr('Oficina o edificio')]); }
  for (const r in PI) for (const z of PI[r]) { const key = 'i:' + z.k; if (!seen.has(key) && ICN[z.k]) { seen.add(key); L.push([ICN[z.k][0], tr(ICN[z.k][1])]); } }
  L.push(['▬', tr('Calle (carros y personas)')]);
  $('legL').innerHTML = L.map(([a, b]) => '<p style="display:flex;gap:12px;align-items:center;font-size:19px;font-weight:700;margin:10px 4px"><span style="font-size:26px;width:34px;text-align:center">' + a + '</span>' + esc(b) + '</p>').join('');
  $('legM').hidden = false; };
$('eRest').onclick = () => { $('edMoreM').hidden = true; if (!HR.size) { toast(tr('No hay filas borradas.')); return; }
  if (!confirm(tr('¿Volver a poner estas filas en el mapa?') + ' ' + [...HR].join(', '))) return; edDo(() => { HR.clear(); }); };
$('tRot').onclick = () => { if (ED.sel) edDo(() => { const b = edBox(), cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2; [b[2], b[3]] = [b[3], b[2]]; b[0] = Math.round(cx - b[2] / 2); b[1] = Math.round(cy - b[3] / 2);
  if (ED.sel.k === 'r') b[4] = { 'x+': 'y+', 'x-': 'y-', 'y+': 'x+', 'y-': 'x-' }[b[4]] || b[4]; }); };
$('tName').onclick = () => { const s = ED.sel; if (!s || s.k !== 'b') return; const n = prompt(tr('Nombre'), tr(LD.bx[s.i].t || '')); if (n == null) return; edDo(() => { LD.bx[s.i].t = n.trim().slice(0, 30); }); };
$('tTxt').onclick = () => { const s = ED.sel; if (!s || s.k !== 'b') return; const x = LD.bx[s.i], nx = x.lr == null ? 0 : x.lr === 0 ? 90 : null;
  edDo(() => { if (nx == null) delete x.lr; else x.lr = nx; }); toast(tr('Nombre') + ': ' + tr(nx == null ? 'automático' : nx === 0 ? 'acostado' : 'parado')); };
$('tCol').onclick = () => { const s = ED.sel; if (!s || s.k !== 'b') return; edDo(() => { const x = LD.bx[s.i]; x.s = STY[(STY.indexOf(x.s) + 1) % STY.length]; }); };
$('tFlip').onclick = () => { if (ED.sel && ED.sel.k === 'r') edDo(() => { const b = G[ED.sel.id]; b[4] = { 'x+': 'x-', 'x-': 'x+', 'y+': 'y-', 'y-': 'y+' }[b[4]] || b[4]; }); toast(tr('Posición 1') + ': ' + tr(DIRS[G[ED.sel.id][4]])); };
$('tSR').onclick = () => { if (ED.sel && ED.sel.k === 'r') edDo(() => { const r = ED.sel.id; SR.has(r) ? SR.delete(r) : SR.add(r); }); };
/* ---------- bahías de una fila ---------- */
const BAY = { r: null };
const countOn = r => ROWS[r].m.reduce((k, m) => k + m.toString(2).split('1').length - 1, 0);
function bayDraw() {
  const r = BAY.r; if (!r || !ROWS[r]) { $('bayM').hidden = true; return; }
  const N = nPos(r), F = fondoMax(r) || 1, a = areaOf(r);
  $('bayT').textContent = tr('Bahías de') + ' ' + r;
  $('bayI').textContent = N + ' ' + tr('posiciones') + ' × ' + F + ' ' + tr('de fondo') + ' · ' + countOn(r) + ' ' + tr('lugares');
  let h = '<table><thead><tr><th></th>';
  for (let p = 1; p <= N; p++) h += '<th><button data-col="' + p + '" aria-label="' + esc(tr('Posición') + ' ' + p) + '">' + p2(p) + '</button></th>';
  h += '</tr></thead><tbody>';
  for (let f = 1; f <= F; f++) { h += '<tr><th>' + esc(tr('Fondo')) + ' ' + f + (f === 1 && F > 1 ? '<small>' + esc(tr('atrás')) + '</small>' : f === F && F > 1 ? '<small>' + esc(tr('pasillo')) + '</small>' : '') + '</th>';
    for (let p = 1; p <= N; p++) { const on = has(r, p, f);
      h += '<td><button data-cell="' + p + ':' + f + '" class="' + (on ? 'on' : 'off') + '" style="' + (on ? 'background:' + AC[a] + ';color:' + ink(a) : '') + '" aria-label="' + esc(codeOf(r, p, f) + ' ' + tr(on ? 'existe' : 'borrada')) + '">' + (on ? '✓' : '+') + '</button></td>'; }
    h += '</tr>'; }
  $('bayG').innerHTML = h + '</tbody></table>';
  $('bPm').disabled = N <= 1; $('bFm').disabled = F <= 1;
}
function bayDo(f) { const r = BAY.r; edDo(() => { f(ROWS[r]); rebuildAll(); }); bayDraw(); }
function bayOpen(r) { BAY.r = r; $('bayM').hidden = false; bayDraw(); }
$('tBay').onclick = () => { if (ED.sel && ED.sel.k === 'r') bayOpen(ED.sel.id); };
$('bayG').onclick = e => { const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.cell) { const [p, f] = b.dataset.cell.split(':').map(Number); bayDo(R => { R.m[p - 1] ^= 1 << (f - 1); }); return; }
  if (b.dataset.col) { const p = +b.dataset.col, F = fondoMax(BAY.r) || 1, full = (1 << F) - 1; bayDo(R => { R.m[p - 1] = R.m[p - 1] === full ? 0 : full; }); } };
$('bPp').onclick = () => bayDo(R => { R.m.push((1 << Math.max(1, Math.max(...R.m.map(topBit)))) - 1); });
$('bPm').onclick = () => { const r = BAY.r; if (nPos(r) <= 1) return; if (!confirm(tr('¿Quitar la última posición de') + ' ' + r + ' (' + p2(nPos(r)) + ')?')) return; bayDo(R => { R.m.pop(); }); };
$('bFp').onclick = () => bayDo(R => { const F = Math.max(1, ...R.m.map(topBit)); R.m = R.m.map(m => m | (1 << F)); });
$('bFm').onclick = () => { const r = BAY.r, F = fondoMax(r); if (F <= 1) return; if (!confirm(tr('¿Quitar el fondo') + ' ' + F + ' ' + tr('de todas las posiciones de') + ' ' + r + '?')) return; bayDo(R => { R.m = R.m.map(m => m & ~(1 << (F - 1))); }); };
$('bFlip').onclick = () => { const r = BAY.r; edDo(() => { FS.has(r) ? FS.delete(r) : FS.add(r); }); bayDraw(); toast(tr('Fondo 1 cambió de lado. Míralo en el mapa.')); };
$('bayOk').onclick = () => { $('bayM').hidden = true; };
$('bRng').onclick = () => { const r = BAY.r; if (!r || !ROWS[r]) return; const N = nPos(r); // varias posiciones con el mismo número de fondos
  const v = prompt(tr('Posiciones y fondos. Ej.: 1-10=4, 11-15=3, 16-20=2'), ''); if (v == null || !v.trim()) return;
  const parts = []; for (const seg of v.split(/[,;\n]+/)) { if (!seg.trim()) continue;
    const m = seg.match(/^\s*(\d+)\s*(?:(?:-|–|a|al|hasta)\s*(\d+))?\s*(?:=|:|→|x|con)\s*(\d+)\s*$/i);
    if (!m) { toast(tr('No entendí:') + ' ' + seg.trim()); return; }
    let a = +m[1], b = +(m[2] || m[1]), f = +m[3]; if (a > b) [a, b] = [b, a];
    if (a < 1 || b > N) { toast(tr('Esa fila tiene posiciones 1 a') + ' ' + N); return; } if (f < 0 || f > 12) { toast(tr('Fondos entre 0 y 12')); return; }
    parts.push([a, b, f]); }
  bayDo(R => { for (const [a, b, f] of parts) for (let p = a; p <= b; p++) R.m[p - 1] = (1 << f) - 1; });
  drawFull(false); toast(r + ' · ' + parts.map(([a, b, f]) => (a === b ? a : a + '–' + b) + ': ' + f).join(' · ')); };
$('bNum').onclick = () => { const r = BAY.r; if (!r || !ROWS[r]) return; const N0 = nPos(r);
  const v = prompt(tr('¿Cuántas posiciones tiene') + ' ' + r + '?', String(N0)); if (v == null) return;
  const N = /^\d+$/.test(v.trim()) ? +v.trim() : 0; if (!N || N > 300) { toast(tr('Escribe solo el número, ej. 20')); return; }
  if (N === N0) return;
  if (N < N0 && !confirm(tr('Al quitar posiciones se borran sus bahías.') + ' ' + r + ': ' + N0 + ' → ' + N)) return;
  bayDo(R => { const F = Math.max(1, ...R.m.map(topBit)); while (R.m.length < N) R.m.push((1 << F) - 1); R.m.length = N; });
  drawFull(false); toast(r + ': 1 → ' + N); };
$('bRev').onclick = () => { const r = BAY.r; if (!r || !G[r]) return; // el 1 pasa al otro lado de la fila
  edDo(() => { G[r][4] = { 'x+': 'x-', 'x-': 'x+', 'y+': 'y-', 'y-': 'y+' }[rowDir(r)]; });
  bayDraw(); drawFull(false); const d = rowDir(r); toast(r + ': ' + (d[0] === 'x' ? tr('El 1 ahora está a la') : tr('El 1 ahora está')) + ' ' + tr(DIRS[d])); };
function newRow(p) {
  const n = (prompt(tr('Nombre de la fila nueva (ej. E09)'), '') || '').trim().toUpperCase().replace(/^([A-G])(\d)$/, '$10$2');
  if (!n) { drawFull(false); edUI(); return; }
  if (!/^[A-G]\d{2}$/.test(n)) { alert(tr('El nombre debe ser una letra de la A a la G y dos números, ej. E09.')); drawFull(false); edUI(); return; }
  if (ROWS[n] && !HR.has(n)) { alert(tr('Esa fila ya existe en el mapa.')); drawFull(false); edUI(); return; }
  if (ROWS[n] && HR.has(n)) { if (confirm(tr('La fila') + ' ' + n + ' ' + tr('estaba borrada. ¿La vuelvo a poner aquí?'))) edDo(() => { HR.delete(n); const g = G[n]; g[0] = Math.round(p[0] - g[2] / 2); g[1] = Math.round(p[1] - g[3] / 2); ED.sel = { k: 'r', id: n }; }); else { drawFull(false); edUI(); } return; }
  const N = parseInt(prompt(tr('¿Cuántas posiciones tiene?'), '10'), 10); if (!(N >= 1 && N <= 99)) { drawFull(false); edUI(); return; }
  const F = parseInt(prompt(tr('¿Cuántos carros de fondo?'), '2'), 10); if (!(F >= 1 && F <= 31)) { drawFull(false); edUI(); return; }
  const w = N * 12, h = Math.max(14, F * 22);
  edDo(() => { ROWS[n] = { a: n[0], t: 'B', m: Array(N).fill((1 << F) - 1) }; G[n] = [Math.round(p[0] - w / 2), Math.round(p[1] - h / 2), w, h, 'x+']; rebuildAll(); ED.sel = { k: 'r', id: n }; });
  toast(tr('Fila') + ' ' + n + ' ' + tr('creada. Arrástrala a su lugar.'));
}
/* ajuste fino */
const edMv = (dx, dy) => () => { if (ED.sel) edDo(() => { const b = edBox(); b[0] += dx; b[1] += dy; }); };
$('pU').onclick = edMv(0, -1); $('pD').onclick = edMv(0, 1); $('pL').onclick = edMv(-1, 0); $('pR').onclick = edMv(1, 0);
/* abajo y arriba */
$('eUndo').onclick = () => { const t = ED.undo.pop(); if (!t) return; edLoad(t); ED.sel = null; edSave(); drawFull(false); edUI(); };
$('eAdd').onclick = () => { $('edAddM').hidden = false; };
$('eMore').onclick = () => { $('eMag').querySelector('b').textContent = tr('Imán') + ': ' + tr(ED.mag ? 'sí' : 'no'); $('eFine').querySelector('b').textContent = tr('Ajuste fino') + ': ' + tr(ED.fine ? 'sí' : 'no'); $('edMoreM').hidden = false; };
document.querySelectorAll('.sheet').forEach(m => m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) m.hidden = true; }));
[['aSt', 'st'], ['aBx', 'bx'], ['aZn', 'zn'], ['aHd', 'hd'], ['aCl', 'cl'], ['aRow', 'row'], ['aChg', 'chg'], ['aDv', 'dv']].forEach(([id, k]) => $(id).onclick = () => { $('edAddM').hidden = true; ED.place = k; ED.sel = null; drawFull(false); edUI(); });
$('eMag').onclick = () => { ED.mag = !ED.mag; $('edMoreM').hidden = true; toast(tr('Imán') + ': ' + tr(ED.mag ? 'sí' : 'no')); };
$('eFine').onclick = () => { ED.fine = !ED.fine; $('edMoreM').hidden = true; edUI(); };
$('eReset').onclick = () => { $('edMoreM').hidden = true; if (!confirm(tr('¿Volver al mapa original? Se borran tus cambios en este celular.'))) return; try { localStorage.removeItem('ymapEd'); } catch (e) {} location.reload(); };
$('edHint').onclick = () => { ED.place = null; edUI(); };
function edEnter() { if (GPS.watch != null) stopTrack(); const box = $('full'), sc = ppu(), c = [(box.scrollLeft + box.clientWidth / 2) / sc, (box.scrollTop + box.clientHeight / 2) / sc];
  ED.on = true; ED.sel = null; ED.undo = []; ED.place = null; edUI(); zoom = Math.max(zoom, 2); drawFull(false); centerOn(c); edUI(); toast(tr('Se guarda en este equipo. Para pasarlo a todos: ⚙️ → Guardar para todos.')); }
function edExit() { ED.on = false; ED.sel = null; ED.place = null; ED.drag = null; ['edAddM', 'edMoreM', 'icoM'].forEach(i => $(i).hidden = true); edUI(); drawFull(false); }
$('eBtn').onclick = () => { if (ADM.on) edEnter(); };
/* ---------- administrador: solo con el PIN se puede editar el mapa ---------- */
const ADM = { on: false };
const admNow = () => { try { return localStorage.getItem('admin') === 'true' && !!JSON.parse(localStorage.getItem('apin') || '""'); } catch (e) { return false; } }; // un solo admin para Salida VIN y el mapa; el PIN lo revisa Supabase
const admPin = () => { try { return String(JSON.parse(localStorage.getItem('apin') || '""') || ''); } catch (e) { return ''; } };
function admOff() { ADM.on = false; try { localStorage.removeItem('yAdm'); localStorage.removeItem('apin'); localStorage.setItem('admin', 'false'); } catch (e) {} if (ED.on) edExit(); admUI(); }
ADM.on = admNow();
window.addEventListener('storage', e => { if (e.key === 'admin' || e.key === 'apin') { const on = admNow(); if (on !== ADM.on) { ADM.on = on; if (!on && ED.on) edExit(); admUI(); } } });
const sha = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(x => x.toString(16).padStart(2, '0')).join('');
function admUI() { $('gear').hidden = !ADM.on || ED.on; $('admBtn').textContent = ADM.on ? tr('🔓 Salir de admin') : tr('🔒 Admin'); edUI(); }
$('admBtn').onclick = async () => {
  if (ADM.on) { if (!confirm(tr('¿Salir de admin en este celular?'))) return; admOff(); toast(tr('Saliste de admin.')); return; }
  const p0 = prompt(tr('PIN de administrador'), ''); if (p0 == null) return; const p = p0.trim(); if (!p) return;
  let ok = false;
  try { ok = (await cloudRpc('admin_ok', { p_pin: p })) === true; }
  catch (e) { toast(tr('No hay conexión.')); return; }
  if (!ok) { toast(tr('PIN incorrecto.')); return; }
  ADM.on = true; try { localStorage.setItem('apin', JSON.stringify(p)); localStorage.setItem('admin', 'true'); } catch (e) {} admUI(); toast(tr('Eres admin: ya puedes editar el mapa.')); };
$('eDone').onclick = () => { edExit(); $('ver').textContent = 'v' + VERSION + ' · ' + ALL.length + ' ' + tr('lugares'); };
$('eCopy').onclick = async () => { const t = edSnap();
  try { await navigator.clipboard.writeText(t); toast(tr('Mapa copiado. Pégamelo en el chat para dejarlo fijo para todos.')); } catch (e) { prompt(tr('Copiar mapa'), t); } };
window.addEventListener('hashchange', () => { if (ED.on) edExit(); });
window.addEventListener('resize', () => { if (ED.on) edBarPos(); });

/* ---------- ⚙️ ajustes de admin + mapa guardado para todos (cifrado con la llave del mapa) ---------- */
const CLOUD = { url: 'https://whlyqrycnilecqtmsfpi.supabase.co', key: 'sb_publishable_KB5r7Qw-8fvQEBYYKZPIKw_Zcaj5wJg' };
const ub64 = u => { let s = ''; const a = new Uint8Array(u); for (let i = 0; i < a.length; i += 8192) s += String.fromCharCode.apply(null, a.subarray(i, i + 8192)); return btoa(s); };
const fb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function ykey() { const raw = localStorage.getItem('yk'); if (!raw) throw new Error('nokey'); return crypto.subtle.importKey('raw', fb64(raw), 'AES-GCM', false, ['encrypt', 'decrypt']); }
async function sealMap() { const k = await ykey(), iv = crypto.getRandomValues(new Uint8Array(12)), ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, new TextEncoder().encode(edSnap())); return { v: 1, t: Date.now(), iv: ub64(iv), ct: ub64(ct) }; }
async function openMap(o) { const k = await ykey(), pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fb64(o.iv) }, k, fb64(o.ct)), t = new TextDecoder().decode(pt), e = JSON.parse(t); if (!e || !e.geo || !e.st) throw new Error('bad'); return t; }
async function cloudReq(method, body) { const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 20000);
  try { const r = await fetch(CLOUD.url + '/rest/v1/settings' + (method === 'GET' ? '?key=eq.yard_map&select=value' : '?on_conflict=key'), { method, signal: ctl.signal, cache: 'no-store', headers: Object.assign({ apikey: CLOUD.key, Authorization: 'Bearer ' + CLOUD.key, 'Content-Type': 'application/json' }, method === 'POST' ? { Prefer: 'resolution=merge-duplicates,return=minimal' } : {}), body: body ? JSON.stringify(body) : undefined });
    if (!r.ok) throw new Error('http ' + r.status); return method === 'GET' ? r.json() : null; } finally { clearTimeout(to); } }
async function cloudRpc(fn, args) { const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 20000);
  try { const r = await fetch(CLOUD.url + '/rest/v1/rpc/' + fn, { method: 'POST', signal: ctl.signal, cache: 'no-store', headers: { apikey: CLOUD.key, Authorization: 'Bearer ' + CLOUD.key, 'Content-Type': 'application/json' }, body: JSON.stringify(args || {}) });
    if (!r.ok) { const e = new Error('http ' + r.status); e.status = r.status; throw e; } const t = await r.text(); return t ? JSON.parse(t) : null; } finally { clearTimeout(to); } }
const isDirty = () => { try { const d = localStorage.getItem('ymapDirty'); return d === '1' || (d === null && !!localStorage.getItem('ymapEd') && !localStorage.getItem('ymapT')); } catch (e) { return false; } }; // cambios de antes de esta versión cuentan como sin guardar
function useMap(text, t, dirty) { try { localStorage.setItem('ymapEd', text); localStorage.setItem('ymapT', String(t || 0)); localStorage.setItem('ymapDirty', dirty ? '1' : '0'); } catch (e) {} location.reload(); }
async function pullMap(manual) {
  let row; try { row = await cloudReq('GET'); } catch (e) { if (manual) toast(tr('No hay conexión.')); return; }
  const o = row && row[0] && row[0].value; if (!o || !o.ct) { if (manual) toast(tr('Todavía no hay un mapa guardado para todos.')); return; }
  const mine = +(localStorage.getItem('ymapT') || 0); if (!manual && mine >= o.t) return;
  if (manual && mine >= o.t && !isDirty()) { toast(tr('Ya tienes el mapa más nuevo.')); return; }
  if ((isDirty() || manual) && !confirm(tr('Hay un mapa nuevo guardado para todos. ¿Usarlo? Tus cambios sin guardar en este celular se reemplazan.'))) { if (!manual) try { localStorage.setItem('ymapT', String(o.t)); } catch (e) {} return; }
  let text; try { text = await openMap(o); } catch (e) { if (manual) toast(tr('Entra con la contraseña del mapa otra vez para poder guardar.')); return; }
  useMap(text, o.t, false);
}
async function pushMap() {
  if (!confirm(tr('¿Guardar tu mapa para todos? Todos los celulares y computadores lo van a recibir.'))) return;
  toast(tr('Guardando…'));
  try { const o = await sealMap(); let r;
    try { r = await cloudRpc('admin_setting', { p_pin: admPin(), p_key: 'yard_map', p_value: o }); } catch (e) { if (e.status !== 404) throw e; await cloudReq('POST', [{ key: 'yard_map', value: o }]); r = 'ok'; }
    if (r === 'pin') { admOff(); toast(tr('El PIN no es válido o cambió. Entra otra vez como admin.')); return; }
    localStorage.setItem('ymapT', String(o.t)); localStorage.setItem('ymapDirty', '0'); setInfo(); toast(tr('Mapa guardado para todos.')); }
  catch (e) { toast(tr(e && e.message === 'nokey' ? 'Entra con la contraseña del mapa otra vez para poder guardar.' : 'No se pudo guardar. Revisa la conexión.')); }
}
function setInfo() { $('setI').textContent = isDirty() ? '⚠️ ' + tr('Tienes cambios sin guardar para todos.') : +(localStorage.getItem('ymapT') || 0) ? '✓ ' + tr('Tu mapa está igual al guardado para todos.') : tr('Este mapa solo está en este equipo.'); }
$('gear').onclick = () => { setInfo(); $('setM').hidden = false; };
$('sEdit').onclick = () => { $('setM').hidden = true; if (location.hash !== '#/map') { go('#/map'); setTimeout(() => $('eBtn').click(), 300); } else $('eBtn').click(); };
$('sPush').onclick = () => { $('setM').hidden = true; pushMap(); };
$('sPull').onclick = () => { $('setM').hidden = true; pullMap(true); };
$('sCal').onclick = () => { $('setM').hidden = true; const run = () => $('gCal').click(); if (location.hash !== '#/map') { go('#/map'); setTimeout(run, 300); } else run(); };
$('sReset').onclick = () => { $('setM').hidden = true; $('eReset').click(); };
$('sOut').onclick = () => { $('setM').hidden = true; $('admBtn').click(); };
$('sExp').onclick = async () => { $('setM').hidden = true;
  try { const o = await sealMap(), a = document.createElement('a'), d = new Date();
    a.href = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: 'application/json' })); a.download = 'mapa-yarda-' + d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + '.json';
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast(tr('Archivo listo.')); }
  catch (e) { toast(tr('Entra con la contraseña del mapa otra vez para poder guardar.')); } };
$('sImp').onclick = () => { $('setM').hidden = true; $('impF').click(); };
$('impF').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try { const o = JSON.parse(await f.text()), text = await openMap(o); toast(tr('Mapa importado.')); setTimeout(() => useMap(text, +(localStorage.getItem('ymapT') || 0), true), 600); }
  catch (err) { toast(tr('No se pudo abrir el archivo (¿es de este mapa?).')); } };
admUI(); setTimeout(() => pullMap(false), 800); // trae el mapa guardado para todos si hay uno más nuevo
admUI();

/* ---------- arranque ---------- */
$('ver').textContent = 'v' + VERSION + ' · ' + ALL.length + ' ' + tr('lugares');
applyLang();
function updBar(txt) { // botón para cargar la versión nueva cuando la publico
  if (document.getElementById('updBar')) return; const b = document.createElement('button'); b.id = 'updBar'; b.type = 'button'; b.textContent = '🔄 ' + txt;
  b.style.cssText = 'position:fixed;z-index:9999;left:50%;transform:translateX(-50%);bottom:calc(18px + env(safe-area-inset-bottom));min-height:54px;padding:0 24px;border:0;border-radius:27px;background:#1F8A4C;color:#fff;font:800 16px system-ui,sans-serif;box-shadow:0 6px 22px rgba(0,0,0,.35);max-width:92vw;cursor:pointer';
  b.onclick = () => { b.textContent = '⏳ …'; location.reload(); }; document.body.appendChild(b); }
function swWatch(reg, had) { const show = () => updBar(tr('Hay una versión nueva · Toca para actualizar'));
  reg.addEventListener('updatefound', () => { const w = reg.installing; if (w) w.addEventListener('statechange', () => { if ((w.state === 'installed' || w.state === 'activated') && had) show(); }); });
  const chk = () => reg.update().catch(() => {}); setInterval(chk, 5 * 60000); document.addEventListener('visibilitychange', () => { if (!document.hidden) chk(); }); }
if ('serviceWorker' in navigator) { const had = !!navigator.serviceWorker.controller; navigator.serviceWorker.register('sw.js').then(reg => swWatch(reg, had)).catch(() => {}); }
})();

