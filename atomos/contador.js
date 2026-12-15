/* ☁ ÁTOMO DE LA NUBE «contador» v1.0 — GENERADO por armar.js desde nube/atomos/contador/codigo.js. NO SE EDITA A MANO.
   Lo trae el cargador del núcleo (organos/cargador) cuando un pedido lo necesita, y lo suelta al terminar. */
(function(){
var fabrica = function(){
/* ☁ ÁTOMO DE PANTALLA «contador» (v50, 15/12/2026) — un número con «−» y «＋» (y «↺» para volver al inicio). Sirve para contar
   personas que entran, vueltas, puntos de un partido, repeticiones. props: rotulo, inicio, paso, minimo. Evento «cambia»;
   métodos valor, poner (un número) y limpiar (vuelve al inicio). */
return {
  crear: function(props){
    props = props || {};
    const ini = isFinite(+props.inicio) ? +props.inicio : 0, paso = isFinite(+props.paso) && +props.paso > 0 ? +props.paso : 1;
    const min = props.minimo === undefined || props.minimo === null || !isFinite(+props.minimo) ? -Infinity : +props.minimo;
    let n = ini;
    const nodo = document.createElement('div'); nodo.style.cssText = 'flex:1 1 100%;display:flex;align-items:center;gap:10px;';
    const rot = document.createElement('span'); rot.style.cssText = 'font-size:13px;opacity:.75;'; rot.textContent = String(props.rotulo || '').slice(0, 60);
    const mk = function(t, k){ const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('data-contador', k); b.style.cssText = 'cursor:pointer;min-width:42px;padding:6px 10px;border-radius:6px;border:1px solid rgba(128,128,128,.5);background:transparent;color:inherit;font:inherit;font-size:18px;'; return b; };
    const menos = mk('−', 'menos'), mas = mk('＋', 'mas'), cero = mk('↺', 'cero');
    const vis = document.createElement('b'); vis.setAttribute('data-contador', 'visor'); vis.setAttribute('role', 'status'); vis.style.cssText = 'font-size:30px;min-width:2.5em;text-align:center;font-variant-numeric:tabular-nums;';
    const oyentes = { cambia: [] };
    const pinta = function(){ vis.textContent = String(Math.round(n * 1e6) / 1e6).replace('.', ','); };
    const set = function(v){ n = Math.max(min, v); pinta(); oyentes.cambia.forEach(function(f){ f(); }); };
    menos.addEventListener('click', function(){ set(n - paso); }); mas.addEventListener('click', function(){ set(n + paso); }); cero.addEventListener('click', function(){ set(ini); });
    if (rot.textContent) nodo.appendChild(rot);
    nodo.appendChild(menos); nodo.appendChild(vis); nodo.appendChild(mas); nodo.appendChild(cero); pinta();
    return { nodo: nodo, on: function(ev, fn){ if (oyentes[ev]) oyentes[ev].push(fn); }, valor: function(){ return vis.textContent; },
      poner: function(v){ const x = parseFloat(String(v).replace(',', '.')); if (isFinite(x)) set(x); }, limpiar: function(){ set(ini); } };
  }
};
};
if (typeof window !== 'undefined' && typeof window.__atomoNubeLlega === 'function') window.__atomoNubeLlega("contador", "1.0", fabrica);
else if (typeof module !== 'undefined' && module.exports) module.exports = fabrica;
})();
