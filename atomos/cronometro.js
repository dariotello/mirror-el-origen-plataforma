/* ☁ ÁTOMO DE LA NUBE «cronometro» v1.0 — GENERADO por armar.js desde nube/atomos/cronometro/codigo.js. NO SE EDITA A MANO.
   Lo trae el cargador del núcleo (organos/cargador) cuando un pedido lo necesita, y lo suelta al terminar. */
(function(){
var fabrica = function(){
/* ☁ ÁTOMO DE PANTALLA «cronometro» (v50, 15/12/2026) — un reloj que cuenta: hacia adelante (cronómetro) o hacia atrás
   (temporizador, con props.regresiva_seg). Botones ▶/⏸, ↺ y «vuelta». Evento «vuelta» (tocaste «vuelta») y «termina» (la cuenta
   regresiva llegó a 0); método «valor» = lo que marca («01:23,4»), y iniciar / pausar / reiniciar. El tiempo lo mide el reloj del
   dispositivo (Date.now), no los ticks: no se atrasa si la pestaña se duerme. Al salir de la pantalla (desarmar) se apaga solo. */
function _mmss(ms){ ms = Math.max(0, ms); const d = Math.floor(ms / 100) % 10, s = Math.floor(ms / 1000), m = Math.floor(s / 60);
  return (m < 10 ? '0' : '') + m + ':' + (s % 60 < 10 ? '0' : '') + (s % 60) + ',' + d; }
return {
  crear: function(props){
    props = props || {};
    const reg = Math.max(0, Math.min(86400, Math.round(+props.regresiva_seg || 0))) * 1000;
    const nodo = document.createElement('div');
    nodo.style.cssText = 'flex:1 1 100%;display:flex;flex-wrap:wrap;align-items:center;gap:8px;';
    const vis = document.createElement('div'); vis.setAttribute('data-crono', 'visor'); vis.setAttribute('role', 'timer');
    vis.style.cssText = 'flex:1 1 100%;font-size:34px;font-variant-numeric:tabular-nums;letter-spacing:1px;';
    const rot = document.createElement('div'); rot.style.cssText = 'flex:1 1 100%;font-size:12px;opacity:.7;'; rot.textContent = String(props.rotulo || (reg ? 'Temporizador' : 'Cronómetro')).slice(0, 60);
    const mk = function(t, k){ const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('data-crono', k); b.style.cssText = 'cursor:pointer;padding:5px 12px;border-radius:6px;border:1px solid rgba(128,128,128,.5);background:transparent;color:inherit;font:inherit;font-size:14px;'; nodo.appendChild(b); return b; };
    nodo.appendChild(rot); nodo.appendChild(vis);
    const bIr = mk('▶ iniciar', 'iniciar'), bRe = mk('↺ reiniciar', 'reiniciar'), bVu = reg ? null : mk('⏱ vuelta', 'vuelta');
    const oyentes = { vuelta: [], termina: [] };
    let acum = 0, desde = 0, tic = null;
    const corrido = function(){ return acum + (desde ? Date.now() - desde : 0); };
    const marca = function(){ return reg ? Math.max(0, reg - corrido()) : corrido(); };
    const pinta = function(){ vis.textContent = _mmss(marca()); };
    function pausar(){ if (desde){ acum += Date.now() - desde; desde = 0; } clearInterval(tic); tic = null; bIr.textContent = '▶ seguir'; }
    function iniciar(){ if (desde || (reg && marca() <= 0)) return; desde = Date.now(); bIr.textContent = '⏸ pausa';
      tic = setInterval(function(){ if (!nodo.isConnected){ clearInterval(tic); tic = null; desde = 0; return; } pinta();
        if (reg && marca() <= 0){ pausar(); bIr.textContent = '▶ iniciar'; vis.textContent = '00:00,0 ⏰'; oyentes.termina.forEach(function(f){ f(); }); } }, 100); }
    function reiniciar(){ pausar(); acum = 0; bIr.textContent = '▶ iniciar'; pinta(); }
    bIr.addEventListener('click', function(){ if (desde) pausar(); else iniciar(); });
    bRe.addEventListener('click', reiniciar);
    if (bVu) bVu.addEventListener('click', function(){ oyentes.vuelta.forEach(function(f){ f(); }); });
    pinta();
    return { nodo: nodo, on: function(ev, fn){ if (oyentes[ev]) oyentes[ev].push(fn); }, valor: function(){ return _mmss(marca()); }, iniciar: iniciar, pausar: pausar, reiniciar: reiniciar };
  }
};
};
if (typeof window !== 'undefined' && typeof window.__atomoNubeLlega === 'function') window.__atomoNubeLlega("cronometro", "1.0", fabrica);
else if (typeof module !== 'undefined' && module.exports) module.exports = fabrica;
})();
