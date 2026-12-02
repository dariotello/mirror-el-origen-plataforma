/* ☁ ÁTOMO DE LA NUBE «interruptor» v1.0 — GENERADO por armar.js desde nube/atomos/interruptor/codigo.js. NO SE EDITA A MANO.
   Lo trae el cargador del núcleo (organos/cargador) cuando un pedido lo necesita, y lo suelta al terminar. */
(function(){
var fabrica = function(){
/* ☁ ÁTOMO DE PANTALLA «interruptor» (v40-ordenes, 01/12/2026) — un botón que alterna entre opciones (DEG ⇄ RAD, °C ⇄ °F, …).
   props.opciones = [{ ver: 'DEG', valor: '#deg' }, { ver: 'RAD', valor: '#rad' }]. Evento «cambia»; método «valor» = la opción
   que quedó. No sabe para qué sirve: la receta lo enlaza con el átomo lógico que corresponda. */
return {
  crear: function(props){
    props = props || {};
    const op = (Array.isArray(props.opciones) && props.opciones.length ? props.opciones : [{ ver: 'sí', valor: 'si' }, { ver: 'no', valor: 'no' }]).slice(0, 6);
    let i = 0;
    const nodo = document.createElement('button');
    nodo.type = 'button';
    nodo.style.cssText = 'cursor:pointer;padding:4px 10px;border-radius:12px;border:1px solid currentColor;background:transparent;color:inherit;font:inherit;font-size:12px;';
    const pinta = function(){ nodo.textContent = String(props.rotulo ? props.rotulo + ': ' : '') + String(op[i].ver) + ' ⇄'; nodo.setAttribute('data-valor', String(op[i].valor)); };
    pinta();
    const oyentes = { cambia: [] };
    nodo.addEventListener('click', function(){ i = (i + 1) % op.length; pinta(); oyentes.cambia.forEach(function(f){ f(); }); });
    return { nodo: nodo, on: function(ev, fn){ if (oyentes[ev]) oyentes[ev].push(fn); }, valor: function(){ return String(op[i].valor); } };
  }
};
};
if (typeof window !== 'undefined' && typeof window.__atomoNubeLlega === 'function') window.__atomoNubeLlega("interruptor", "1.0", fabrica);
else if (typeof module !== 'undefined' && module.exports) module.exports = fabrica;
})();
