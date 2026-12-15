/* ☁ ÁTOMO DE LA NUBE «documento» v1.0 — GENERADO por armar.js desde nube/atomos/documento/codigo.js. NO SE EDITA A MANO.
   Lo trae el cargador del núcleo (organos/cargador) cuando un pedido lo necesita, y lo suelta al terminar. */
(function(){
var fabrica = function(){
/* ☁ ÁTOMO DE PANTALLA «documento» (v50, 15/12/2026) — un texto de varios renglones para escribir (bloc de notas, acta, borrador,
   guion de una clase). props: placeholder, renglones. Evento «cambia» (al dejar de escribir); métodos valor, poner, limpiar y
   agregar (suma un renglón al final: otro átomo puede ir anotando ahí). Vive solo mientras la herramienta está armada; para
   llevárselo, «💾 a mi compu» baja la herramienta entera. */
return {
  crear: function(props){
    props = props || {};
    const nodo = document.createElement('textarea');
    nodo.rows = Math.max(3, Math.min(20, Math.round(+props.renglones || 8)));
    nodo.placeholder = String(props.placeholder || 'Escribí acá…').slice(0, 160); nodo.setAttribute('aria-label', nodo.placeholder);
    nodo.style.cssText = 'flex:1 1 100%;min-width:0;padding:8px;border-radius:6px;border:1px solid rgba(128,128,128,.5);background:transparent;color:inherit;font:inherit;font-size:14px;line-height:1.45;resize:vertical;';
    const oyentes = { cambia: [] };
    nodo.addEventListener('change', function(){ oyentes.cambia.forEach(function(f){ f(); }); });
    return { nodo: nodo, on: function(ev, fn){ if (oyentes[ev]) oyentes[ev].push(fn); },
      valor: function(){ return nodo.value; }, poner: function(v){ nodo.value = v == null ? '' : String(v); }, limpiar: function(){ nodo.value = ''; },
      agregar: function(v){ v = v == null ? '' : String(v).trim(); if (!v) return; nodo.value = nodo.value ? nodo.value.replace(/\n?$/, '\n') + v : v; } };
  }
};
};
if (typeof window !== 'undefined' && typeof window.__atomoNubeLlega === 'function') window.__atomoNubeLlega("documento", "1.0", fabrica);
else if (typeof module !== 'undefined' && module.exports) module.exports = fabrica;
})();
