/* ☁ ÁTOMO DE LA NUBE «teclado» v1.0 — GENERADO por armar.js desde nube/atomos/teclado/codigo.js. NO SE EDITA A MANO.
   Lo trae el cargador del núcleo (organos/cargador) cuando un pedido lo necesita, y lo suelta al terminar. */
(function(){
var fabrica = function(){
/* ☁ ÁTOMO DE PANTALLA «teclado» (v40-ordenes, 01/12/2026) — una grilla de teclas. Genérico: la receta dice qué teclas lleva
   (props.teclas = [{ ver: 'sen', pone: 'sen(' }, …] o textos sueltos). Evento «tecla»; método «valor» = lo que pone la última
   tecla tocada. No calcula ni decide nada: solo avisa qué se tocó. Lo usa la 🧮 calculadora científica; sirve para cualquier
   herramienta con botonera (un conversor, un teclado de notas, un tablero). */
return {
  crear: function(props){
    props = props || {};
    const nodo = document.createElement('div');
    const cols = Math.max(1, Math.min(8, +props.columnas || 5));
    nodo.style.cssText = 'flex:1 1 100%;display:grid;grid-template-columns:repeat(' + cols + ',minmax(0,1fr));gap:6px;';
    let ultimo = '';
    const oyentes = { tecla: [] };
    (Array.isArray(props.teclas) ? props.teclas : []).slice(0, 60).forEach(function(k){
      const ver = String(typeof k === 'object' && k ? (k.ver != null ? k.ver : k.pone) : k), pone = String(typeof k === 'object' && k ? (k.pone != null ? k.pone : k.ver) : k);
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = ver; b.setAttribute('data-tecla', pone);
      b.style.cssText = 'cursor:pointer;padding:6px 4px;border-radius:6px;border:1px solid rgba(128,128,128,.5);background:transparent;color:inherit;font:inherit;font-size:13px;min-width:0;';
      b.addEventListener('click', function(){ ultimo = pone; oyentes.tecla.forEach(function(f){ f(); }); });
      nodo.appendChild(b);
    });
    return { nodo: nodo, on: function(ev, fn){ if (oyentes[ev]) oyentes[ev].push(fn); }, valor: function(){ return ultimo; } };
  }
};
};
if (typeof window !== 'undefined' && typeof window.__atomoNubeLlega === 'function') window.__atomoNubeLlega("teclado", "1.0", fabrica);
else if (typeof module !== 'undefined' && module.exports) module.exports = fabrica;
})();
