/* ☁ ÁTOMO DE LA NUBE «grafico» v1.0 — GENERADO por armar.js desde nube/atomos/grafico/codigo.js. NO SE EDITA A MANO.
   Lo trae el cargador del núcleo (organos/cargador) cuando un pedido lo necesita, y lo suelta al terminar. */
(function(){
var fabrica = function(){
/* ☁ ÁTOMO DE PANTALLA «grafico» (v60, 27/12/2026) — dibuja (SVG, sin librerías) lo que le entreguen con «poner»:
     · datos: el «valor» de una tabla (encabezado y filas con tabulador), de una lista («Ana 8») o un texto con un dato por renglón.
       Con nombres → barras; con dos columnas de números → puntos unidos (x, y): el gráfico de una práctica de laboratorio.
       Si hay varias columnas de números, un selector elige cuál graficar (de entrada, la última: el promedio, la cuenta).
     · tipo "funcion": una función de x («sen(x)», «y = x^2 - 3»), con desde/hasta. La evalúa el átomo «calcular» (usa: calcular).
   Donde la función no existe (1/x en 0, tan en π/2) la línea se CORTA, no se une. Lo que no es un número queda afuera y se dice cuántos. */
const NS = 'http://www.w3.org/2000/svg', AZUL = '#3987e5', W = 480, HT = 270, M = { l: 52, r: 14, t: 14, b: 44 };
function _num(s){ s = String(s == null ? '' : s).trim().replace(/−/g, '-').replace(',', '.'); return /^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(s) ? parseFloat(s) : NaN; }
function _f(v){ const a = Math.abs(v); if (a !== 0 && (a >= 1e7 || a < 1e-4)) return v.toExponential(2).replace('.', ',').replace(/-/g, '−'); return String(Number(v.toPrecision(6))).replace('.', ',').replace(/^-/, '−'); }
function leer(txt){
  const L = String(txt == null ? '' : txt).split('\n').filter(function(x){ return x.trim(); }); if (!L.length) return null;
  if (L[0].indexOf('\t') >= 0){
    const cab = L[0].split('\t'), fs = L.slice(1).map(function(l){ return l.split('\t'); });
    const tipo = cab.map(function(_, i){ const v = fs.map(function(f){ return String(f[i] || '').trim(); }).filter(Boolean); if (!v.length) return 'vacia'; if (v.every(function(x){ return /^[☑☐]$/.test(x); })) return 'casilla'; const n = v.filter(function(x){ return !isNaN(_num(x)); }).length; return n && n >= v.length / 2 ? 'num' : 'texto'; });
    const nums = cab.map(function(_, i){ return i; }).filter(function(i){ return tipo[i] === 'num'; }), rot = tipo.indexOf('texto');
    if (!nums.length){ const c = tipo.indexOf('casilla'); if (c < 0) return { error: 'todavía no hay números para graficar' }; const m = fs.filter(function(f){ return f[c] === '☑'; }).length; return { rotulos: ['☑ ' + cab[c], '☐ sin marcar'], series: [{ nombre: cab[c], v: [m, fs.length - m] }] }; }
    if (rot < 0 && nums.length > 1) return { x: { nombre: cab[nums[0]], v: fs.map(function(f){ return _num(f[nums[0]]); }) }, series: nums.slice(1).map(function(i){ return { nombre: cab[i], v: fs.map(function(f){ return _num(f[i]); }) }; }) };
    return { rotulos: fs.map(function(f, k){ return rot >= 0 && f[rot] ? f[rot] : 'fila ' + (k + 1); }), series: nums.map(function(i){ return { nombre: cab[i], v: fs.map(function(f){ return _num(f[i]); }) }; }) };
  }
  if (L.every(function(l){ return /^[☑☐]/.test(l); }) && !L.some(function(l){ return /\d\s*$/.test(l); })){ const m = L.filter(function(l){ return /^☑/.test(l); }).length; return { rotulos: ['☑ marcados', '☐ sin marcar'], series: [{ nombre: 'cantidad', v: [m, L.length - m] }] }; }
  const p = L.map(function(l){ const m = /^(.*?)[\s:=;]*([−-]?\d+(?:[.,]\d+)?)\s*$/.exec(l.replace(/^[☑☐~]\s*/, '')); return m ? { r: m[1].trim(), n: _num(m[2]) } : { r: l.trim(), n: NaN }; });
  if (!p.some(function(x){ return !isNaN(x.n); })) return { error: 'todavía no hay números para graficar (poné un dato por renglón, por ejemplo «Ana 8»)' };
  return { rotulos: p.map(function(x, k){ return x.r || String(k + 1); }), series: [{ nombre: 'valor', v: p.map(function(x){ return x.n; }) }] };
}
function marcas(a, b, n){ if (a === b){ a -= 1; b += 1; } const p0 = (b - a) / (n || 5), e = Math.pow(10, Math.floor(Math.log10(p0))), q = p0 / e, p = (q <= 1 ? 1 : q <= 2 ? 2 : q <= 5 ? 5 : 10) * e, r = []; for (let v = Math.ceil(a / p - 1e-9) * p; v <= b + p * 1e-9; v += p) r.push(Number(v.toPrecision(12))); return { paso: p, v: r }; }
function funcion(expr, d, h, calc, modo){
  const ex = String(expr || '').replace(/^\s*(?:y|f\s*\(\s*x\s*\))\s*=\s*/i, '').trim(); if (!ex) return null;
  const N = 600, pts = []; let ulterr = '', bien = 0;
  for (let i = 0; i <= N; i++){ const x = d + (h - d) * i / N; let y = NaN; try { y = calc.conDatos(ex, { x: x }, modo); bien++; } catch(e){ if (!e.indef) ulterr = e.message; } pts.push([x, y]); }
  if (!bien) return { error: ulterr ? 'no entiendo esa función (' + ulterr + '). Probá así: x^2 - 3 o sen(x)' : 'esa función no existe en ningún punto entre ' + _f(d) + ' y ' + _f(h) };
  const ys = pts.map(function(p){ return p[1]; }).filter(isFinite).sort(function(a, b){ return a - b; }); let lo = ys[0], hi = ys[ys.length - 1]; const q1 = ys[Math.floor(ys.length * .1)], q9 = ys[Math.floor(ys.length * .9)], iq = q9 - q1;
  const salto = ys.length < N + 1 || pts.some(function(p, i){ return i && isFinite(p[1]) && isFinite(pts[i - 1][1]) && Math.abs(p[1] - pts[i - 1][1]) > 8 * (iq || 1); });
  if (salto && iq > 0){ lo = Math.max(lo, q1 - iq); hi = Math.min(hi, q9 + iq); }   // una asíntota no aplasta el resto
  return { expr: ex, pts: pts, lo: lo, hi: hi };
}
return {
  leer: leer, funcion: funcion,
  crear: function(props, usa){
    props = props || {}; const calc = usa && usa.calcular, esF = props.tipo === 'funcion', modo = props.angulos === 'deg' ? 'deg' : 'rad';
    let ult = String(props.funcion || ''), elegida = null;
    const nodo = document.createElement('div'); nodo.style.cssText = 'flex:1 1 100%;min-width:0;'; nodo.setAttribute('data-grafico', esF ? 'funcion' : 'datos');
    const barra = document.createElement('div'); barra.style.cssText = 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12px;margin-bottom:4px;';
    const lienzo = document.createElement('div'); lienzo.style.cssText = 'position:relative;';
    const nota = document.createElement('div'); nota.setAttribute('role', 'status'); nota.style.cssText = 'font-size:12px;opacity:.8;min-height:1.3em;';
    const sel = document.createElement('select'); sel.setAttribute('aria-label', 'qué columna graficar'); sel.style.cssText = 'background:transparent;color:inherit;border:1px solid rgba(128,128,128,.5);border-radius:6px;padding:3px 6px;font:inherit;font-size:12px;display:none;';
    sel.addEventListener('change', function(){ elegida = sel.value; dibujar(); }); barra.appendChild(sel);
    const lim = {}; if (esF) ['desde', 'hasta'].forEach(function(k){ const l = document.createElement('label'); l.textContent = (k === 'desde' ? 'x desde ' : ' hasta '); const i = document.createElement('input'); i.type = 'text'; i.inputMode = 'decimal'; i.value = String(isFinite(+props[k]) && props[k] !== undefined && props[k] !== null ? +props[k] : (k === 'desde' ? -10 : 10)).replace('.', ','); i.setAttribute('aria-label', 'x ' + k); i.style.cssText = 'width:56px;padding:3px 6px;border-radius:6px;border:1px solid rgba(128,128,128,.5);background:transparent;color:inherit;font:inherit;'; i.addEventListener('change', dibujar); l.appendChild(i); barra.appendChild(l); lim[k] = i; });
    nodo.appendChild(barra); nodo.appendChild(lienzo); nodo.appendChild(nota);
    const tip = document.createElement('div'); tip.style.cssText = 'position:absolute;display:none;pointer-events:none;background:#1a1a19;color:#fff;font-size:12px;padding:3px 8px;border-radius:6px;white-space:nowrap;transform:translate(-50%,-130%);z-index:2;';
    function E(p, t, a, tx){ const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (tx !== undefined) e.textContent = tx; p.appendChild(e); return e; }
    function avisar(m){ lienzo.innerHTML = ''; nota.textContent = m; }
    function globo(el, x, y, t){ E(el, 'title', {}, t); el.addEventListener('mouseenter', function(){ tip.textContent = t; tip.style.left = Math.max(12, Math.min(88, x / W * 100)) + '%'; tip.style.top = (y / HT * 100) + '%'; tip.style.display = 'block'; }); el.addEventListener('mouseleave', function(){ tip.style.display = 'none'; }); }
    function base(lo, hi, titulo, ejeY){
      lienzo.innerHTML = ''; const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 ' + W + ' ' + HT); s.setAttribute('role', 'img'); s.setAttribute('aria-label', titulo); s.style.cssText = 'display:block;width:100%;height:auto;color:inherit;font-family:inherit;';
      lienzo.appendChild(s); lienzo.appendChild(tip); tip.style.display = 'none';
      const mk = marcas(lo, hi, 5), a = Math.min(lo, mk.v[0]), b = Math.max(hi, mk.v[mk.v.length - 1]) , dy = (b - a) || 1, Y = function(v){ return M.t + (HT - M.t - M.b) * (1 - (v - a) / dy); };
      mk.v.forEach(function(v){ E(s, 'line', { x1: M.l, x2: W - M.r, y1: Y(v), y2: Y(v), stroke: 'currentColor', 'stroke-opacity': v === 0 ? .55 : .14, 'stroke-width': 1 }); E(s, 'text', { x: M.l - 6, y: Y(v) + 4, 'text-anchor': 'end', 'font-size': 11, fill: 'currentColor', 'fill-opacity': .75 }, _f(v)); });
      if (ejeY) E(s, 'text', { x: 12, y: (HT - M.b + M.t) / 2, 'text-anchor': 'middle', 'font-size': 11, fill: 'currentColor', transform: 'rotate(-90 12 ' + (HT - M.b + M.t) / 2 + ')' }, ejeY.slice(0, 32));
      return { s: s, Y: Y, a: a, b: b };
    }
    function ejeX(s, mk, X, nom){ mk.v.forEach(function(v){ E(s, 'text', { x: X(v), y: HT - M.b + 16, 'text-anchor': 'middle', 'font-size': 11, fill: 'currentColor', 'fill-opacity': .75 }, _f(v)); }); if (nom) E(s, 'text', { x: (M.l + W - M.r) / 2, y: HT - 8, 'text-anchor': 'middle', 'font-size': 11, fill: 'currentColor' }, nom.slice(0, 40)); }
    function dibujar(){
      if (esF){
        if (!ult.trim()) return avisar('Escribí una función de x, por ejemplo: sen(x) o x^2 - 3');
        const d = _num(lim.desde.value), h = _num(lim.hasta.value); if (!(d < h)) return avisar('«desde» y «hasta» tienen que ser números, y «desde» el menor.');
        const F = calc ? funcion(ult, d, h, calc, modo) : { error: 'falta el átomo «calcular»' }; if (!F) return avisar('Escribí una función de x.'); if (F.error) return avisar('⚠ ' + F.error + '.');
        let lo = F.lo, hi = F.hi; const mg = (hi - lo) * .06 || 1; lo -= mg; hi += mg;
        const B = base(lo, hi, 'Gráfico de y = ' + F.expr, 'y'), X = function(v){ return M.l + (W - M.l - M.r) * (v - d) / (h - d); }, mk = marcas(d, h, 7); ejeX(B.s, mk, X, 'x');
        if (d < 0 && h > 0) E(B.s, 'line', { x1: X(0), x2: X(0), y1: M.t, y2: HT - M.b, stroke: 'currentColor', 'stroke-opacity': .55 });
        let cam = '', abierto = false, cortes = 0, ant = null; F.pts.forEach(function(p){ const ok = isFinite(p[1]) && p[1] >= B.a - (B.b - B.a) && p[1] <= B.b + (B.b - B.a), sal = ant !== null && Math.abs(p[1] - ant) > (B.b - B.a); if (!ok || sal){ if (abierto) cortes++; abierto = false; } if (ok){ const y = Math.max(M.t - 2, Math.min(HT - M.b + 2, B.Y(p[1]))); cam += (abierto ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + y.toFixed(1); abierto = true; ant = p[1]; } else ant = null; });
        E(B.s, 'path', { d: cam, fill: 'none', stroke: AZUL, 'stroke-width': 2, 'stroke-linejoin': 'round', 'data-curva': '1' });
        const cur = E(B.s, 'circle', { r: 4.5, fill: AZUL, visibility: 'hidden' }), zona = E(B.s, 'rect', { x: M.l, y: M.t, width: W - M.l - M.r, height: HT - M.t - M.b, fill: 'transparent' });
        zona.addEventListener('mousemove', function(ev){ const r = B.s.getBoundingClientRect(), px = (ev.clientX - r.left) / r.width * W, k = Math.round((px - M.l) / (W - M.l - M.r) * (F.pts.length - 1)), p = F.pts[Math.max(0, Math.min(F.pts.length - 1, k))]; if (!isFinite(p[1]) || p[1] < B.a || p[1] > B.b){ cur.setAttribute('visibility', 'hidden'); tip.style.display = 'none'; return; } cur.setAttribute('cx', X(p[0])); cur.setAttribute('cy', B.Y(p[1])); cur.setAttribute('visibility', 'visible'); tip.textContent = 'x = ' + _f(p[0]) + ' · y = ' + _f(p[1]); tip.style.left = Math.max(18, Math.min(82, X(p[0]) / W * 100)) + '%'; tip.style.top = (B.Y(p[1]) / HT * 100) + '%'; tip.style.display = 'block'; });
        zona.addEventListener('mouseleave', function(){ cur.setAttribute('visibility', 'hidden'); tip.style.display = 'none'; });
        nota.textContent = 'y = ' + F.expr + (/sen|sin|cos|tan|tg/i.test(F.expr) ? ' · x en ' + (modo === 'rad' ? 'radianes' : 'grados') : '') + (cortes && F.pts.some(function(p){ return !isFinite(p[1]); }) ? ' · donde no existe, la línea se corta' : ''); return;
      }
      const D = leer(ult); if (!D || D.error){ sel.style.display = 'none'; return avisar(D ? '📈 ' + D.error.charAt(0).toUpperCase() + D.error.slice(1) + '.' : '📈 Cargá datos y el gráfico aparece solo.'); }
      const S = D.series; let S0 = S.find(function(x){ return x.nombre === elegida; }) || S[S.length - 1];
      sel.innerHTML = ''; S.forEach(function(x){ const o = document.createElement('option'); o.value = o.textContent = x.nombre; o.style.color = '#0b0b0b'; sel.appendChild(o); }); sel.value = S0.nombre; sel.style.display = S.length > 1 ? '' : 'none';
      let fuera = 0;
      if (D.x){
        const p = []; D.x.v.forEach(function(x, i){ if (isNaN(x) || isNaN(S0.v[i])) fuera++; else p.push([x, S0.v[i]]); }); if (!p.length) return avisar('📈 Todavía no hay filas completas para graficar.'); p.sort(function(a, b){ return a[0] - b[0]; });
        const ys = p.map(function(q){ return q[1]; }), xs = p.map(function(q){ return q[0]; }), mx = marcas(Math.min.apply(null, xs), Math.max.apply(null, xs), 6), xa = Math.min(xs[0], mx.v[0]), xb = Math.max(xs[xs.length - 1], mx.v[mx.v.length - 1]);
        const x0 = xa === xb ? xa - 1 : xa, x1 = xa === xb ? xb + 1 : xb, B = base(Math.min.apply(null, ys), Math.max.apply(null, ys), S0.nombre + ' según ' + D.x.nombre, S0.nombre), X = function(v){ return M.l + 8 + (W - M.l - M.r - 16) * (v - x0) / (x1 - x0); };
        ejeX(B.s, mx, X, D.x.nombre); if (props.tipo !== 'puntos') E(B.s, 'path', { d: p.map(function(q, i){ return (i ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + B.Y(q[1]).toFixed(1); }).join(''), fill: 'none', stroke: AZUL, 'stroke-width': 2 });
        p.forEach(function(q){ const c = E(B.s, 'circle', { cx: X(q[0]), cy: B.Y(q[1]), r: 5, fill: AZUL, 'data-punto': _f(q[0]) + ';' + _f(q[1]) }); globo(c, X(q[0]), B.Y(q[1]), D.x.nombre + ' ' + _f(q[0]) + ' · ' + S0.nombre + ' ' + _f(q[1])); });
        nota.textContent = S0.nombre + ' según ' + D.x.nombre + ' · ' + p.length + (p.length === 1 ? ' punto' : ' puntos') + (fuera ? ' · ' + fuera + ' sin número, afuera' : ''); return;
      }
      let q = D.rotulos.map(function(r, i){ return [r, S0.v[i]]; }).filter(function(x){ if (isNaN(x[1])){ fuera++; return false; } return true; }); if (!q.length) return avisar('📈 Todavía no hay números en «' + S0.nombre + '».');
      const muchas = q.length > 40 ? q.length : 0; if (muchas) q = q.slice(0, 40);
      const vs = q.map(function(x){ return x[1]; }), B = base(Math.min(0, Math.min.apply(null, vs)), Math.max(0, Math.max.apply(null, vs)), S0.nombre, S0.nombre), an = (W - M.l - M.r) / q.length, bw = Math.max(3, Math.min(46, an - 4)), largo = Math.max(3, Math.floor(an / 6.2)), salto = largo < 4 ? Math.ceil(26 / an) : 1;
      q.forEach(function(x, i){ const cx = M.l + an * (i + .5), y0 = B.Y(0), y1 = B.Y(x[1]), h = Math.abs(y1 - y0), r = Math.min(4, bw / 2, h), up = y1 <= y0, l = cx - bw / 2, d = cx + bw / 2, s = up ? 1 : -1;
        const b = E(B.s, 'path', { d: 'M' + l + ' ' + y0 + 'V' + (y1 + s * r) + 'Q' + l + ' ' + y1 + ' ' + (l + r) + ' ' + y1 + 'H' + (d - r) + 'Q' + d + ' ' + y1 + ' ' + d + ' ' + (y1 + s * r) + 'V' + y0 + 'Z', fill: AZUL, 'data-barra': x[0] + ';' + _f(x[1]) }); globo(b, cx, Math.min(y0, y1), x[0] + ': ' + _f(x[1]));
        if (q.length <= 12) E(B.s, 'text', { x: cx, y: up ? y1 - 4 : y1 + 12, 'text-anchor': 'middle', 'font-size': 11, fill: 'currentColor' }, _f(x[1]));
        if (i % salto === 0) E(B.s, 'text', { x: cx, y: HT - M.b + 16, 'text-anchor': 'middle', 'font-size': 11, fill: 'currentColor', 'fill-opacity': .85 }, x[0].length > largo * salto ? x[0].slice(0, Math.max(2, largo * salto - 1)) + '…' : x[0]); });
      nota.textContent = S0.nombre + ' · ' + q.length + (q.length === 1 ? ' dato' : ' datos') + (fuera ? ' · ' + fuera + ' sin número, afuera' : '') + (muchas ? ' · muestro los primeros 40 de ' + muchas : '');
    }
    dibujar();
    return { nodo: nodo, poner: function(v){ ult = v == null ? '' : String(v); dibujar(); }, limpiar: function(){ ult = ''; dibujar(); } };
  }
};
};
if (typeof window !== 'undefined' && typeof window.__atomoNubeLlega === 'function') window.__atomoNubeLlega("grafico", "1.0", fabrica);
else if (typeof module !== 'undefined' && module.exports) module.exports = fabrica;
})();
