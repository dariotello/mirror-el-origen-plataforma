/* ☁ ÁTOMO DE LA NUBE «lista» v1.1 — GENERADO por armar.js desde nube/atomos/lista/codigo.js. NO SE EDITA A MANO.
   Lo trae el cargador del núcleo (organos/cargador) cuando un pedido lo necesita, y lo suelta al terminar. */
(function(){
var fabrica = function(){
/* ☁ ÁTOMO DE PANTALLA «lista» (v40-nube, 23/11/2026 · 1.1 v50, 15/12/2026) — ítems que se agregan, se tachan (toque) y se quitan (✕).
   Métodos «agregar» y «vaciar». Lo escrito vive solo mientras la herramienta está armada.
   1.1: props.casillas = true → cada ítem lleva una casilla ☐/☑ (lista de asistencia, de control); método «valor» = los ítems,
   uno por renglón (con ☑/☐ si hay casillas, y «~» adelante si está tachado), y evento «cambia» cada vez que se agrega, se marca
   o se quita uno: así un átomo lógico (estadística) puede contar presentes o sacar un promedio sin código nuevo. */
return {
  crear: function(props){
    props = props || {};
    const casillas = props.casillas === true;
    const nodo = document.createElement('ul');
    nodo.style.cssText = 'flex:1 1 100%;margin:4px 0 0;padding-left:' + (casillas ? '4px;list-style:none' : '20px') + ';font-size:15px;';
    const oyentes = { cambia: [] }, avisar = function(){ oyentes.cambia.forEach(function(f){ f(); }); };
    function agregar(v){
      const s = String(v == null ? '' : v).trim().slice(0, 200); if (!s) return;
      const li = document.createElement('li'); li.style.cursor = 'pointer';
      let ck = null;
      if (casillas){ ck = document.createElement('input'); ck.type = 'checkbox'; ck.style.cssText = 'margin-right:8px;cursor:pointer;'; ck.setAttribute('aria-label', 'marcar ' + s); ck.addEventListener('change', avisar); li.appendChild(ck); }
      const tx = document.createElement('span'); tx.textContent = s;
      tx.addEventListener('click', function(){ if (ck){ ck.checked = !ck.checked; } else tx.style.textDecoration = tx.style.textDecoration ? '' : 'line-through'; avisar(); });
      const x = document.createElement('button'); x.type = 'button'; x.textContent = '✕'; x.title = 'quitar';
      x.style.cssText = 'margin-left:8px;cursor:pointer;background:transparent;border:0;color:inherit;opacity:.6;';
      x.addEventListener('click', function(){ li.remove(); avisar(); });
      li.appendChild(tx); li.appendChild(x); nodo.appendChild(li);
      avisar();
    }
    function valor(){
      return [].map.call(nodo.children, function(li){ const ck = li.querySelector('input[type=checkbox]'), tx = li.querySelector('span');
        return (ck ? (ck.checked ? '☑ ' : '☐ ') : (tx.style.textDecoration ? '~ ' : '')) + tx.textContent; }).join('\n');
    }
    return { nodo: nodo, agregar: agregar, vaciar: function(){ nodo.innerHTML = ''; avisar(); }, valor: valor, on: function(ev, fn){ if (oyentes[ev]) oyentes[ev].push(fn); } };
  }
};
};
if (typeof window !== 'undefined' && typeof window.__atomoNubeLlega === 'function') window.__atomoNubeLlega("lista", "1.1", fabrica);
else if (typeof module !== 'undefined' && module.exports) module.exports = fabrica;
})();
