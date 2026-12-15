/* ☁ ÁTOMO DE LA NUBE «convertir» v1.0 — GENERADO por armar.js desde nube/atomos/convertir/codigo.js. NO SE EDITA A MANO.
   Lo trae el cargador del núcleo (organos/cargador) cuando un pedido lo necesita, y lo suelta al terminar. */
(function(){
var fabrica = function(){
/* ☁ ÁTOMO LÓGICO «convertir» (v50, 15/12/2026) — pasa una medida de una unidad a otra con el CÓDIGO (el modelo se equivoca con
   los factores). «5 km a mi», «30 °C a °F», «1,5 kg en lb», «100 km/h a m/s», «3 h a min». Longitud, masa, temperatura, volumen,
   tiempo, velocidad, superficie y datos. Si una unidad no la conoce, o las dos miden cosas distintas (kg → km), lo dice: no adivina. */
const U = {};
function _u(mag, f, nombres){ nombres.forEach(function(n){ U[n] = { mag: mag, f: f }; }); }
_u('longitud', 1e-3, ['mm', 'milimetro', 'milimetros']); _u('longitud', 1e-2, ['cm', 'centimetro', 'centimetros']); _u('longitud', 1, ['m', 'metro', 'metros']);
_u('longitud', 1e3, ['km', 'kilometro', 'kilometros']); _u('longitud', 0.0254, ['in', 'pulgada', 'pulgadas', '"']); _u('longitud', 0.3048, ['ft', 'pie', 'pies']);
_u('longitud', 0.9144, ['yd', 'yarda', 'yardas']); _u('longitud', 1609.344, ['mi', 'milla', 'millas']); _u('longitud', 1852, ['nmi', 'milla nautica', 'millas nauticas']);
_u('masa', 1e-6, ['mg', 'miligramo', 'miligramos']); _u('masa', 1e-3, ['g', 'gr', 'gramo', 'gramos']); _u('masa', 1, ['kg', 'kilo', 'kilos', 'kilogramo', 'kilogramos']);
_u('masa', 1000, ['t', 'tonelada', 'toneladas']); _u('masa', 0.45359237, ['lb', 'lbs', 'libra', 'libras']); _u('masa', 0.028349523125, ['oz', 'onza', 'onzas']);
_u('volumen', 1e-3, ['ml', 'mililitro', 'mililitros', 'cc', 'cm3']); _u('volumen', 1e-2, ['cl', 'centilitro', 'centilitros']); _u('volumen', 1, ['l', 'litro', 'litros']);
_u('volumen', 1000, ['m3', 'metro cubico', 'metros cubicos']); _u('volumen', 3.785411784, ['gal', 'galon', 'galones']); _u('volumen', 0.25, ['taza', 'tazas']);
_u('tiempo', 1e-3, ['ms', 'milisegundo', 'milisegundos']); _u('tiempo', 1, ['s', 'seg', 'segundo', 'segundos']); _u('tiempo', 60, ['min', 'minuto', 'minutos']);
_u('tiempo', 3600, ['h', 'hs', 'hora', 'horas']); _u('tiempo', 86400, ['dia', 'dias', 'd']); _u('tiempo', 604800, ['semana', 'semanas']);
_u('velocidad', 1, ['m/s']); _u('velocidad', 1 / 3.6, ['km/h', 'kmh', 'kph']); _u('velocidad', 0.44704, ['mph', 'mi/h']); _u('velocidad', 1852 / 3600, ['nudo', 'nudos', 'kn']);
_u('superficie', 1, ['m2', 'metro cuadrado', 'metros cuadrados']); _u('superficie', 1e4, ['ha', 'hectarea', 'hectareas']); _u('superficie', 1e6, ['km2']); _u('superficie', 1e-4, ['cm2']);
_u('datos', 1, ['b', 'byte', 'bytes']); _u('datos', 1024, ['kb']); _u('datos', 1048576, ['mb']); _u('datos', 1073741824, ['gb']); _u('datos', 1099511627776, ['tb']);
const TEMP = { c: 'c', '°c': 'c', celsius: 'c', centigrados: 'c', grados: 'c', f: 'f', '°f': 'f', fahrenheit: 'f', k: 'k', kelvin: 'k' };
function _norm(s){ return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/²/g, '2').replace(/³/g, '3').replace(/\s+/g, ' ').trim().replace(/^de /, '').replace(/^grados? /, '°').replace(/^° /, '°'); }
function _fmt(v){ const r = Math.abs(v) >= 1e15 || (v !== 0 && Math.abs(v) < 1e-6) ? v.toExponential(4) : String(Math.round(v * 1e6) / 1e6); return r.replace('.', ',').replace(/^-/, '−'); }
function _aC(v, u){ return u === 'c' ? v : u === 'f' ? (v - 32) * 5 / 9 : v - 273.15; }
function _deC(v, u){ return u === 'c' ? v : u === 'f' ? v * 9 / 5 + 32 : v + 273.15; }
const VER_T = { c: '°C', f: '°F', k: 'K' };
function convertir(txt){
  const m = /^\s*([−-]?\d+(?:[.,]\d+)?)\s*([^\d]+?)\s+(?:a|en|para|->|→|=)\s+([^\d]+?)\s*[?.!]*\s*$/i.exec(String(txt || '').replace(/−/g, '-'));
  if (!m) throw new Error('escribilo así: 5 km a mi · 30 °C a °F · 2 kg a lb');
  const v = parseFloat(m[1].replace(',', '.')), a = _norm(m[2]), b = _norm(m[3]);
  const ta = TEMP[a] || TEMP[a.replace(/^°/, '')], tb = TEMP[b] || TEMP[b.replace(/^°/, '')];
  if (ta && tb){ if (ta === 'k' && v < 0) throw new Error('no hay temperaturas por debajo de 0 K'); const c = _aC(v, ta); if (c < -273.15 - 1e-9) throw new Error('eso está por debajo del cero absoluto'); return _fmt(v) + ' ' + VER_T[ta] + ' = ' + _fmt(_deC(c, tb)) + ' ' + VER_T[tb]; }
  const ua = U[a], ub = U[b];
  if (!ua) throw new Error('no conozco la unidad «' + m[2].trim() + '»');
  if (!ub) throw new Error('no conozco la unidad «' + m[3].trim() + '»');
  if (ua.mag !== ub.mag) throw new Error('«' + m[2].trim() + '» mide ' + ua.mag + ' y «' + m[3].trim() + '» mide ' + ub.mag + ': no se pasa de una a otra');
  return _fmt(v) + ' ' + m[2].trim() + ' = ' + _fmt(v * ua.f / ub.f) + ' ' + m[3].trim();
}
return {
  ejecutar: function(txt){ try { return convertir(txt); } catch(e){ return 'No puedo convertir eso: ' + e.message + '.'; } },
  convertir: convertir
};
};
if (typeof window !== 'undefined' && typeof window.__atomoNubeLlega === 'function') window.__atomoNubeLlega("convertir", "1.0", fabrica);
else if (typeof module !== 'undefined' && module.exports) module.exports = fabrica;
})();
