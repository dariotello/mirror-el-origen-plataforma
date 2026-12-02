/* ☁ ÁTOMO DE LA NUBE «calcular» v1.1 — GENERADO por armar.js desde nube/atomos/calcular/codigo.js. NO SE EDITA A MANO.
   Lo trae el cargador del núcleo (organos/cargador) cuando un pedido lo necesita, y lo suelta al terminar. */
(function(){
var fabrica = function(){
/* ☁ ÁTOMO LÓGICO «calcular» (v40-nube 23/11 · científica 01/12/2026) — hace la cuenta con el CÓDIGO, no con el modelo (que se
   equivoca en aritmética). Sin eval: un analizador chico. Darío (23/11): «…QUE TE OPCIÓN SENO, COSENO, TANGENETE, LOG, FUNCIONES,
   COMO SON LAS CALCULADORAS CIENTÍFICAS, QUIERO HERRAMIENTAS PODEROSAS.»
   Entiende: + − × ÷ ^ % ! y paréntesis, coma o punto decimal; π (pi) y e; sen/sin, cos, tan/tg y sus inversas (asen, acos, atan),
   log (base 10), ln, √ / raiz / sqrt, abs; multiplicación implícita (2π, 3(4+1)). Ángulos en DEG (de fábrica, como la calculadora
   del aula) o RAD: «#rad» / «#deg» cambian el modo, y 30° fuerza grados aunque esté en RAD.
   Si la cuenta no se entiende o no existe (tan 90°, log de un negativo, 0÷0), lo dice: no adivina. */
const _FN = { sen: 'sin', sin: 'sin', seno: 'sin', cos: 'cos', coseno: 'cos', tan: 'tan', tg: 'tan', tangente: 'tan',
  asen: 'asin', asin: 'asin', arcsen: 'asin', arcsin: 'asin', acos: 'acos', arccos: 'acos', atan: 'atan', atg: 'atan', arctan: 'atan', arctg: 'atan',
  log: 'log', ln: 'ln', raiz: 'sqrt', sqrt: 'sqrt', abs: 'abs' };
let _modo = 'deg';
function _calcTokens(s){
  s = String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/×|x(?=\s*[\d(πa-z√])/gi, '*').replace(/·/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/\s+/g, '');
  const out = []; let i = 0;
  while (i < s.length){
    const c = s[i];
    if (/[\d.,]/.test(c)){ let j = i; while (j < s.length && /[\d.,]/.test(s[j])) j++; const n = s.slice(i, j).replace(',', '.'); if (!/^\d*\.?\d+$|^\d+\.$/.test(n)) throw new Error('número raro «' + s.slice(i, j) + '»'); out.push(+n); i = j; continue; }
    if (c === 'π'){ out.push({ k: Math.PI }); i++; continue; }
    if (c === '√'){ out.push({ f: 'sqrt' }); i++; continue; }
    if (/[a-z]/.test(c)){ let j = i; while (j < s.length && /[a-z]/.test(s[j])) j++; const w = s.slice(i, j);
      if (w === 'pi') out.push({ k: Math.PI }); else if (w === 'e') out.push({ k: Math.E }); else if (_FN[w]) out.push({ f: _FN[w] }); else throw new Error('no conozco «' + w + '»');
      i = j; continue; }
    if ('+-*/^()%!°'.indexOf(c) >= 0){ out.push(c); i++; continue; }
    throw new Error('no entiendo «' + c + '»');
  }
  return out;
}
function _fact(n){ if (n < 0 || Math.floor(n) !== n) throw new Error('el factorial es solo de enteros desde 0'); if (n > 170) throw new Error('el factorial de ' + n + ' es demasiado grande'); let r = 1; for (let k = 2; k <= n; k++) r *= k; return r; }
function _aplicar(f, x){
  const g = _modo === 'deg' ? Math.PI / 180 : 1, R = function(v){ return Math.round(v * 1e12) / 1e12; };
  if (f === 'sin') return R(Math.sin(x * g));
  if (f === 'cos') return R(Math.cos(x * g));
  if (f === 'tan'){ const c = R(Math.cos(x * g)); if (c === 0) throw new Error('tan(' + String(x).replace('.', ',') + (_modo === 'deg' ? '°' : '') + ') no está definida'); return Math.sin(x * g) / Math.cos(x * g); }
  if (f === 'asin' || f === 'acos'){ if (x < -1 || x > 1) throw new Error(f.replace('a', 'arc') + ' solo existe entre −1 y 1'); return Math[f](x) / g; }
  if (f === 'atan') return Math.atan(x) / g;
  if (f === 'log' || f === 'ln'){ if (x <= 0) throw new Error(f + ' solo existe para números mayores que 0'); return f === 'log' ? Math.log10(x) : Math.log(x); }
  if (f === 'sqrt'){ if (x < 0) throw new Error('la raíz de un negativo no es un número real'); return Math.sqrt(x); }
  if (f === 'abs') return Math.abs(x);
  throw new Error('función desconocida');
}
function _calcular(expr){
  const tk = _calcTokens(expr); let p = 0;
  if (!tk.length) throw new Error('no hay cuenta');
  const ver = function(){ return tk[p]; }, toma = function(){ return tk[p++]; };
  const arranca = function(t){ return typeof t === 'number' || t === '(' || (t && typeof t === 'object'); };
  function post(v){ for (;;){ const t = ver(); if (t === '!'){ toma(); v = _fact(v); } else if (t === '%'){ toma(); v = v / 100; } else if (t === '°'){ toma(); if (_modo === 'rad') v = v * Math.PI / 180; } else return v; } }
  function prim(){
    const t = toma();
    if (t === '-') return -pot();
    if (t === '+') return pot();
    if (t === '('){ const v = suma(); if (toma() !== ')') throw new Error('falta cerrar un paréntesis'); return post(v); }
    if (typeof t === 'number') return post(t);
    if (t && t.k !== undefined) return post(t.k);
    if (t && t.f){ const x = ver() === '(' ? prim() : pot(); return post(_aplicar(t.f, x)); }
    throw new Error('la cuenta está incompleta');
  }
  function pot(){ const b = prim(); if (ver() === '^'){ toma(); return Math.pow(b, pot()); } return b; }
  function prod(){ let v = pot(); for (;;){ const o = ver();
    if (o === '*' || o === '/'){ toma(); const d = pot(); if (o === '/' && d === 0) throw new Error('no se puede dividir por cero'); v = o === '*' ? v * d : v / d; }
    else if (arranca(o)) v = v * pot();        // multiplicación implícita: 2π, 3(4+1), 2sen(30)
    else return v; } }
  function suma(){ let v = prod(); while (ver() === '+' || ver() === '-'){ const o = toma(), d = prod(); v = o === '+' ? v + d : v - d; } return v; }
  const v = suma();
  if (p < tk.length) throw new Error('sobra algo al final');
  if (!isFinite(v)) throw new Error('el resultado no es un número finito');
  const r = Math.round(v * 1e10) / 1e10;
  return Object.is(r, -0) ? 0 : r;
}
function _fmt(v){ return String(v).replace('.', ','); }
return {
  ejecutar: function(expr){
    const s = String(expr == null ? '' : expr).trim().toLowerCase();
    if (s === '#rad' || s === '#deg'){ _modo = s.slice(1); return _modo === 'deg' ? 'Ángulos en grados (DEG): sen(30) = 0,5' : 'Ángulos en radianes (RAD): cos(π) = −1'; }
    try { return '= ' + _fmt(_calcular(expr)).replace(/^-/, '−'); }
    catch(e){ return 'No entiendo esa cuenta (' + e.message + '). Probá así: (3+4)*2 o sen(30)'; }
  },
  calcular: _calcular,
  modo: function(m){ if (m === 'deg' || m === 'rad') _modo = m; return _modo; }
};
};
if (typeof window !== 'undefined' && typeof window.__atomoNubeLlega === 'function') window.__atomoNubeLlega("calcular", "1.1", fabrica);
else if (typeof module !== 'undefined' && module.exports) module.exports = fabrica;
})();
