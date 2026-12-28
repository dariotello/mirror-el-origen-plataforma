/* ☁ ÁTOMO DE LA NUBE «tabla» v1.0 — GENERADO por armar.js desde nube/atomos/tabla/codigo.js. NO SE EDITA A MANO.
   Lo trae el cargador del núcleo (organos/cargador) cuando un pedido lo necesita, y lo suelta al terminar. */
(function(){
var fabrica = function(){
/* ☁ ÁTOMO DE PANTALLA «tabla» (v60, 27/12/2026) — una planilla chica con columnas y CÁLCULO por fila. Tipos de columna:
   texto · numero · casilla · cuenta (una cuenta con las otras columnas: "(nota_1+nota_2)/2") · promedio · suma (de las columnas numéricas
   cargadas de esa fila). props.pie = promedio | suma pone el total de cada columna abajo. La cuenta la hace el átomo «calcular» (su ficha
   dice usa: calcular): ni el modelo ni un eval. Una celda vacía NO vale cero: la cuenta de esa fila queda vacía; un texto donde va un
   número se marca y no se cuenta. Método «valor» = las filas cargadas, con encabezado, separadas por tabulador: así las leen
   «grafico», «word» y «estadistica». Evento «cambia» en cada tecla: lo que esté conectado se actualiza solo. */
function _id(s){ return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, ''); }
function _num(s){ s = String(s == null ? '' : s).trim().replace(/−/g, '-'); if (/^-?\d{1,3}(\.\d{3})+,\d+$/.test(s)) s = s.replace(/\./g, ''); s = s.replace(',', '.'); return /^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(s) ? parseFloat(s) : NaN; }
function _ver(v){ if (!isFinite(v)) return ''; const r = Math.abs(v) >= 1e5 ? Math.round(v * 100) / 100 : Number(v.toPrecision(6)); return String(r).replace('.', ',').replace(/^-/, '−'); }
const TIPOS = ['texto', 'numero', 'casilla', 'cuenta', 'promedio', 'suma'];
return {
  crear: function(props, usa){
    props = props || {}; const calc = usa && usa.calcular;
    let cols = (Array.isArray(props.columnas) ? props.columnas : []).slice(0, 8).map(function(c){ c = (c && typeof c === 'object') ? c : { nombre: String(c || '') };
      const tp = _id(c.tipo).replace('numerico', 'numero'); return { nombre: String(c.nombre || 'Columna').slice(0, 40), tipo: TIPOS.indexOf(tp) >= 0 ? tp : (c.cuenta ? 'cuenta' : 'texto'), cuenta: String(c.cuenta || '') }; });
    if (!cols.length) cols = [{ nombre: 'Dato', tipo: 'texto', cuenta: '' }, { nombre: 'Valor', tipo: 'numero', cuenta: '' }];
    const pie = /^(promedio|suma)$/.test(props.pie || '') ? props.pie : '', oy = { cambia: [] }, filas = [];
    const auto = function(c){ return c.tipo === 'cuenta' || c.tipo === 'promedio' || c.tipo === 'suma'; }, esNum = function(c){ return c.tipo === 'numero' || auto(c); };
    const nodo = document.createElement('div'); nodo.style.cssText = 'flex:1 1 100%;min-width:0;overflow-x:auto;';
    const T = document.createElement('table'); T.style.cssText = 'border-collapse:collapse;width:100%;font-size:14px;';
    const H = document.createElement('thead'), B = document.createElement('tbody'), F = document.createElement('tfoot'), hr = document.createElement('tr');
    cols.concat([null]).forEach(function(c){ const th = document.createElement('th'); th.textContent = c ? c.nombre : ''; th.style.cssText = 'text-align:' + (c && esNum(c) ? 'right' : 'left') + ';padding:4px 6px;font-weight:600;font-size:12px;opacity:.8;border-bottom:1px solid rgba(128,128,128,.5);'; hr.appendChild(th); });
    H.appendChild(hr); T.appendChild(H); T.appendChild(B); T.appendChild(F); nodo.appendChild(T);
    const mas = document.createElement('button'); mas.type = 'button'; mas.textContent = '＋ fila'; mas.setAttribute('data-tabla', 'fila'); mas.style.cssText = 'cursor:pointer;margin-top:6px;padding:4px 10px;border-radius:6px;border:1px solid rgba(128,128,128,.5);background:transparent;color:inherit;font:inherit;font-size:13px;';
    nodo.appendChild(mas);
    const cargada = function(f){ return f.celdas.some(function(x, i){ return x.el && (cols[i].tipo === 'casilla' ? x.el.checked : x.el.value.trim()); }); };
    // el número de cada celda: null = vacía, NaN = no es un número
    function numeros(f){
      const v = cols.map(function(c, i){ if (c.tipo !== 'numero') return c.tipo === 'casilla' ? (f.celdas[i].el.checked ? 1 : 0) : null; const s = f.celdas[i].el.value.trim(); return s ? _num(s) : null; });
      const base = v.filter(function(x, i){ return cols[i].tipo === 'numero' && x !== null && !isNaN(x); });
      cols.forEach(function(c, i){
        if (c.tipo === 'promedio' || c.tipo === 'suma'){ const s = base.reduce(function(a, b){ return a + b; }, 0); v[i] = base.length ? (c.tipo === 'suma' ? s : s / base.length) : null; }
        else if (c.tipo === 'cuenta'){ const vars = {}; let falta = false; const usadas = _id(c.cuenta);
          cols.forEach(function(d, j){ if (j >= i && auto(d) || j === i || d.tipo === 'texto') return; const k = _id(d.nombre), k2 = k.replace(/_/g, ''); if (v[j] === null || isNaN(v[j])){ if (('_' + usadas + '_').indexOf('_' + k + '_') >= 0 || _id(c.cuenta).replace(/_/g, '').indexOf(k2) >= 0) falta = true; return; } vars[k] = v[j]; vars[k2] = v[j]; });
          try { v[i] = falta || !calc ? null : calc.conDatos(c.cuenta, vars, 'deg'); f.error = ''; } catch(e){ v[i] = NaN; f.error = e.message; } }
      });
      return v;
    }
    function pintar(){
      const tot = cols.map(function(){ return []; }); let marc = cols.map(function(){ return 0; }), n = 0;
      filas.forEach(function(f){ const v = numeros(f), si = cargada(f); if (si) n++;
        f.celdas.forEach(function(x, i){ const c = cols[i];
          if (auto(c)){ x.td.textContent = v[i] === null ? '' : isNaN(v[i]) ? '⚠' : _ver(v[i]); x.td.title = isNaN(v[i]) && v[i] !== null ? (f.error || '') : ''; }
          if (c.tipo === 'numero'){ const mal = v[i] !== null && isNaN(v[i]); x.el.style.outline = mal ? '2px solid #d03b3b' : ''; x.el.title = mal ? 'Esto no es un número: no lo cuento' : ''; x.el.setAttribute('aria-invalid', mal ? 'true' : 'false'); }
          if (c.tipo === 'casilla' && si && x.el.checked) marc[i]++;
          if (esNum(c) && v[i] !== null && !isNaN(v[i])) tot[i].push(v[i]); }); });
      F.innerHTML = '';
      if (pie || cols.some(function(c){ return c.tipo === 'casilla'; })){ const tr = document.createElement('tr');
        cols.concat([null]).forEach(function(c, i){ const td = document.createElement('td'); td.style.cssText = 'padding:5px 6px;font-weight:600;border-top:1px solid rgba(128,128,128,.5);font-variant-numeric:tabular-nums;text-align:' + (c && esNum(c) ? 'right' : 'left') + ';';
          if (c && c.tipo === 'casilla') td.textContent = n ? marc[i] + ' de ' + n : '';
          else if (c && pie && esNum(c) && tot[i].length){ const s = tot[i].reduce(function(a, b){ return a + b; }, 0); td.textContent = pie === 'suma' ? _ver(s) : _ver(Math.abs(s / tot[i].length) < 1000 ? Number((s / tot[i].length).toPrecision(4)) : s / tot[i].length); }
          else if (i === 0 && pie) td.textContent = pie === 'suma' ? 'Suma' : 'Promedio';
          tr.appendChild(td); }); F.appendChild(tr); }
    }
    function cambio(){ pintar(); oy.cambia.forEach(function(f){ f(); }); }
    function fila(vals){
      if (filas.length >= 200) return null; const tr = document.createElement('tr'), f = { tr: tr, celdas: [], error: '' };
      cols.forEach(function(c, i){ const td = document.createElement('td'); td.style.cssText = 'padding:2px 4px;' + (esNum(c) ? 'text-align:right;font-variant-numeric:tabular-nums;' : ''); let el = null;
        if (!auto(c)){ el = document.createElement('input'); el.type = c.tipo === 'casilla' ? 'checkbox' : 'text'; el.setAttribute('aria-label', c.nombre + ', fila ' + (filas.length + 1)); el.setAttribute('data-col', _id(c.nombre));
          if (c.tipo === 'casilla'){ el.style.cursor = 'pointer'; if (vals && /^(☑|x|s[ií]|true|1)$/i.test(String(vals[i] || '').trim())) el.checked = true; el.addEventListener('change', cambio); }
          else { if (c.tipo === 'numero') el.inputMode = 'decimal'; el.maxLength = 120; el.style.cssText = 'width:100%;box-sizing:border-box;min-width:' + (c.tipo === 'numero' ? 56 : 90) + 'px;padding:4px 6px;border-radius:5px;border:1px solid rgba(128,128,128,.35);background:transparent;color:inherit;font:inherit;' + (c.tipo === 'numero' ? 'text-align:right;' : '');
            if (vals && vals[i] != null) el.value = String(vals[i]); el.addEventListener('input', cambio);
            el.addEventListener('keydown', function(e){ if (e.key !== 'Enter') return; e.preventDefault(); const k = filas.indexOf(f); if (k === filas.length - 1) fila(); const s = filas[k + 1]; if (s){ const p = s.celdas.find(function(x){ return x.el && x.el.type === 'text'; }); if (p) p.el.focus(); } }); }
          td.appendChild(el); }
        f.celdas.push({ td: td, el: el }); tr.appendChild(td); });
      const tx = document.createElement('td'), x = document.createElement('button'); x.type = 'button'; x.textContent = '✕'; x.title = 'quitar la fila'; x.setAttribute('aria-label', 'quitar la fila'); x.style.cssText = 'cursor:pointer;background:transparent;border:0;color:inherit;opacity:.5;';
      x.addEventListener('click', function(){ filas.splice(filas.indexOf(f), 1); tr.remove(); if (!filas.length) fila(); cambio(); }); tx.appendChild(x); tr.appendChild(tx);
      filas.push(f); B.appendChild(tr); return f;
    }
    mas.addEventListener('click', function(){ const f = fila(); if (f){ const p = f.celdas.find(function(x){ return x.el; }); if (p) p.el.focus(); } });
    const n0 = Math.max(1, Math.min(40, Math.round(+props.filas || 3))); for (let k = 0; k < n0; k++) fila();
    pintar();
    const partir = function(l){ return String(l).split(l.indexOf('\t') >= 0 ? '\t' : ';').map(function(x){ return x.trim(); }); };
    function valor(){
      const L = filas.filter(cargada).map(function(f){ return f.celdas.map(function(x, i){ return cols[i].tipo === 'casilla' ? (x.el.checked ? '☑' : '☐') : (x.el ? x.el.value.trim().replace(/\t/g, ' ') : x.td.textContent); }).join('\t'); });
      return L.length ? [cols.map(function(c){ return c.nombre; }).join('\t')].concat(L).join('\n') : '';
    }
    function borrar(){ filas.splice(0).forEach(function(f){ f.tr.remove(); }); }
    return { nodo: nodo, on: function(ev, fn){ if (oy[ev]) oy[ev].push(fn); }, valor: valor,
      agregar: function(v){ v = String(v == null ? '' : v).trim(); if (!v) return; const l = filas.find(function(f){ return !cargada(f); }), n = fila(partir(v)); if (l && n){ B.insertBefore(n.tr, l.tr); filas.splice(filas.indexOf(l), 0, filas.pop()); } cambio(); },
      vaciar: function(){ borrar(); for (let k = 0; k < n0; k++) fila(); cambio(); } };
  }
};
};
if (typeof window !== 'undefined' && typeof window.__atomoNubeLlega === 'function') window.__atomoNubeLlega("tabla", "1.0", fabrica);
else if (typeof module !== 'undefined' && module.exports) module.exports = fabrica;
})();
