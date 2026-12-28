/* ☁ ÁTOMO DE LA NUBE «estadistica» v1.1 — GENERADO por armar.js desde nube/atomos/estadistica/codigo.js. NO SE EDITA A MANO.
   Lo trae el cargador del núcleo (organos/cargador) cuando un pedido lo necesita, y lo suelta al terminar. */
(function(){
var fabrica = function(){
/* ☁ ÁTOMO LÓGICO «estadistica» (v50, 15/12/2026) — resume una lista con el CÓDIGO: cuántos ítems hay, cuántos están marcados
   (☑, la lista de asistencia) y, si los renglones traen números («Ana 8», «Juan 6,5»), la suma, el promedio, el mínimo y el
   máximo. Lee el «valor» de una lista (un ítem por renglón) o números sueltos separados por espacios o punto y coma. */
function _num(s){ const m = /(?:^|[\s:=])([−-]?\d+(?:[.,]\d+)?)(?!\S*[a-z])\s*$/i.exec(String(s).replace(/−/g, '-')) || /([−-]?\d+(?:[.,]\d+)?)/.exec(String(s).replace(/−/g, '-')); return m ? parseFloat(m[1].replace(',', '.')) : NaN; }
function _f(v){ return String(Math.abs(v) >= 1 || v === 0 ? Math.round(v * 100) / 100 : Number(v.toPrecision(3))).replace('.', ',').replace(/^-/, '−'); }
function resumir(txt){
  let t = String(txt == null ? '' : txt);
  if (t.indexOf('\t') >= 0){   // v60: el «valor» de una tabla → sin el encabezado; el número es el de la última columna numérica
    const f = t.split('\n').filter(function(x){ return x.trim(); }).map(function(x){ return x.split('\t'); }), cu = f.slice(1), n = f[0].length; let cn = -1, cc = -1;
    for (let i = 0; i < n; i++){ const v = cu.map(function(r){ return String(r[i] || '').trim(); }).filter(Boolean); if (v.length && v.every(function(x){ return /^[☑☐]$/.test(x); })) cc = i; else if (v.length && v.every(function(x){ return /^[−-]?\d+(?:[.,]\d+)?$/.test(x); })) cn = i; }
    const r = { items: cu.length, marcados: 0, casillas: cc >= 0, numeros: [], columna: cn >= 0 ? f[0][cn] : '' };
    cu.forEach(function(x){ if (cc >= 0 && x[cc] === '☑') r.marcados++; const v = cn >= 0 ? parseFloat(String(x[cn] || '').replace('−', '-').replace(',', '.')) : NaN; if (isFinite(v)) r.numeros.push(v); });
    return r;
  }
  let ren = t.split(/\n/).map(function(x){ return x.trim(); }).filter(Boolean);
  if (ren.length === 1 && !/^[☑☐~]/.test(ren[0]) && /^[\d\s.,;−-]+$/.test(ren[0])) ren = ren[0].split(/\s*;\s*|\s+/).filter(Boolean);
  const r = { items: ren.length, marcados: 0, casillas: false, numeros: [] };
  ren.forEach(function(x){ if (/^[☑☐]/.test(x)){ r.casillas = true; if (/^☑/.test(x)) r.marcados++; } const n = _num(x.replace(/^[☑☐~]\s*/, '')); if (isFinite(n)) r.numeros.push(n); });
  return r;
}
return {
  ejecutar: function(txt){
    const r = resumir(txt);
    if (!r.items) return 'Todavía no hay nada para contar.';
    const p = [];
    if (r.casillas) p.push('✔ ' + r.marcados + ' de ' + r.items + ' marcados' + (r.items - r.marcados ? ' (faltan ' + (r.items - r.marcados) + ')' : ''));
    else p.push(r.items + (r.items === 1 ? ' ítem' : ' ítems'));
    if (r.numeros.length){ const s = r.numeros.reduce(function(a, b){ return a + b; }, 0);
      p.push((r.columna && !/^promedio$/i.test(r.columna) ? r.columna + ': ' : '') + 'promedio ' + _f(s / r.numeros.length) + (r.numeros.length < r.items ? ' (de ' + r.numeros.length + ' con número)' : ''), 'mín ' + _f(Math.min.apply(null, r.numeros)), 'máx ' + _f(Math.max.apply(null, r.numeros)), 'suma ' + _f(s)); }
    return p.join(' · ');
  },
  resumir: resumir
};
};
if (typeof window !== 'undefined' && typeof window.__atomoNubeLlega === 'function') window.__atomoNubeLlega("estadistica", "1.1", fabrica);
else if (typeof module !== 'undefined' && module.exports) module.exports = fabrica;
})();
