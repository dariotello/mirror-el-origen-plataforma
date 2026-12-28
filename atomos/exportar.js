/* ☁ ÁTOMO DE LA NUBE «exportar» v1.1 — GENERADO por armar.js desde nube/atomos/exportar/codigo.js. NO SE EDITA A MANO.
   Lo trae el cargador del núcleo (organos/cargador) cuando un pedido lo necesita, y lo suelta al terminar. */
(function(){
var fabrica = function(){
/* ☁ ÁTOMO LÓGICO «exportar» (v50, 15/12/2026) — 💾 «Guardalo en mi compu». Arma UN archivo HTML autocontenido con la herramienta:
   su receta, el código de SUS átomos (los mismos archivos que sirve la nube, sin tocarlos) y el armador. Al abrirlo con doble clic
   (file://) se arma solo, sin internet: una política de seguridad (CSP) le prohíbe pedir nada a la red. La app no se queda con
   copia: el archivo se le entrega al navegador para que lo baje, y listo. Lo trae el núcleo solo al tocar «💾 a mi compu». */
function _js(s){ return String(s || '').replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--'); }
function _json(o){ return JSON.stringify(o).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029'); }
function _esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
function nombreArchivo(n){ const s = String(n || 'herramienta').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase().slice(0, 60); return (s || 'herramienta') + '.html'; }
function html(o){
  o = o || {}; const r = o.receta, cod = o.codigos || {}, rs = (o.recetas && o.recetas.length ? o.recetas : [r]);   // v60: varias herramientas conectadas en UN archivo (o.recetas + o.cables: [[de, a], …])
  if (!r || !Array.isArray(r.atomos)) throw new Error('no hay receta para bajar');
  const ids = rs.reduce(function(a, x){ return a.concat(x.atomos); }, []).concat(['armador']).filter(function(x, i, a){ return a.indexOf(x) === i; });
  const falta = ids.filter(function(id){ return !cod[id]; }); if (falta.length) throw new Error('no tengo el código de: ' + falta.join(', '));
  const fichas = (o.fichas || []).filter(function(f){ return ids.indexOf(f.id) >= 0; }).map(function(f){ return { id: f.id, clase: f.clase, rol: f.rol, eventos: f.eventos || [], metodos: f.metodos || [], props: f.props, en_recetas: f.en_recetas, usa: f.usa, da_datos: f.da_datos, recibe_datos: f.recibe_datos }; });
  const nota = 'Bajada de ' + String(o.app || 'tu MIRROR') + (o.cuando ? ' el ' + o.cuando : '') + '. Funciona sola en tu compu, sin internet; lo que escribas vive mientras esté abierta.';
  return '<!DOCTYPE html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n'
    + '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data:">\n'
    + '<title>' + _esc(String(r.nombre || 'Herramienta').replace(/^[^\wÀ-ÿ¿¡]+/, '')) + '</title>\n'
    + '<!-- 💾 Herramienta armada con átomos por ' + _esc(o.app || 'MIRROR') + (o.build ? ' (build ' + _esc(o.build) + ')' : '') + '. Archivo autocontenido: no pide nada a internet ni guarda nada. -->\n'
    + '<style>body{margin:0;min-height:100vh;background:#0b0d14;color:#e8e9f0;font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;display:flex;justify-content:center;align-items:flex-start;padding:28px 12px;box-sizing:border-box}'
    + '.msg{display:flex;gap:10px;width:100%;max-width:560px}.av{display:none}.bubble{flex:1;background:#141826;border:1px solid #2a3150;border-radius:14px;padding:16px}button,input,textarea{color:inherit}</style>\n</head>\n<body>\n<div id="app" style="width:100%;display:flex;flex-direction:column;align-items:center;gap:16px"></div>\n'
    + '<script>window.__F={};window.__atomoNubeLlega=function(id,v,f){window.__F[id]=f;};</script>\n'
    + ids.map(function(id){ return '<script>\n' + _js(cod[id]) + '\n</script>\n'; }).join('')
    + '<script>\n(function(){\nvar RS=' + _json(rs) + ',CB=' + _json(o.cables || []) + ',CAT={atomos:' + _json(fichas) + '},C={};\n'
    + 'function traer(id){if(!C[id]){var f=window.__F[id];if(typeof f!=="function")return Promise.reject(new Error("falta «"+id+"»"));C[id]={inst:f()};}return Promise.resolve(C[id]);}\n'
    + 'var app=document.getElementById("app");\n'
    + 'traer("armador").then(function(a){return Promise.all(RS.map(function(R){return a.inst.armarReceta(R,{catalogo:CAT,traer:traer,soltar:function(){},cargados:C,suelta:true,nota:' + _json(nota) + '});}))'
    + '.then(function(hs){CB.forEach(function(c){a.inst.conectar(hs[c[0]],hs[c[1]]);});return hs;});})'
    + '.then(function(hs){hs.forEach(function(h){app.appendChild(h.nodo);});document.documentElement.setAttribute("data-lista","1");})'
    + '.catch(function(e){app.textContent="No pude abrir la herramienta: "+(e&&e.message||e);});\n})();\n</script>\n</body>\n</html>\n';
}
return { html: html, nombreArchivo: nombreArchivo };
};
if (typeof window !== 'undefined' && typeof window.__atomoNubeLlega === 'function') window.__atomoNubeLlega("exportar", "1.1", fabrica);
else if (typeof module !== 'undefined' && module.exports) module.exports = fabrica;
})();
