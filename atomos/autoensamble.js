/* ☁ ÁTOMO DE LA NUBE «autoensamble» v1.0 — GENERADO por armar.js desde nube/atomos/autoensamble/codigo.js. NO SE EDITA A MANO.
   Lo trae el cargador del núcleo (organos/cargador) cuando un pedido lo necesita, y lo suelta al terminar. */
(function(){
var fabrica = function(){
/* ☁ ÁTOMO LÓGICO «autoensamble» (v50, 15/12/2026) — ⭐ AUTOENSAMBLE EN VIVO. Darío (14/12): «NECESITO QUE PASEMOS A LA V50, QUE VUELE
   LITERALMENTE… YA NO ES UN JUGUETE ES UNA APP DE BANGUARDIA».
   Cuando piden una herramienta que NO está en el catálogo de recetas («armame una lista de asistencia», «un cronómetro para la
   clase»), este átomo le pide al MOTOR una RECETA en JSON que use SOLO los átomos del catálogo (le pasa sus fichas: qué hace cada
   uno, sus eventos, métodos y props). El reparto es claro:
     · el modelo elige QUÉ átomos y cómo se conectan;
     · la app decide si la receta vale (el armador la valida contra las fichas: átomos y acciones que existen, datos planos, con
       topes) y la arma. Del modelo no se ejecuta NADA: una receta es una descripción, no código.
   Si el pedido necesita algo que ningún átomo hace («armame un GPS»), el motor tiene que decirlo con {"falta": …} y la app lo dice
   de frente y lo anota (🧠 registro de lo que faltó). Si no es una herramienta («armame un plan de estudio»), devuelve
   {"no_es_herramienta": true} y el pedido sigue su camino de siempre (la charla). */
const LIMITE_CATALOGO = 40;
const EJEMPLO = { id: 'lista', nombre: '📝 Lista de tareas', atomos: ['superficie', 'campo', 'boton', 'lista'],
  pantalla: [{ id: 'item', atomo: 'campo', props: { placeholder: 'Escribí una tarea y Enter' } }, { id: 'sumar', atomo: 'boton', props: { texto: '＋ agregar' } }, { id: 'items', atomo: 'lista', props: {} }],
  enlaces: [{ cuando: 'sumar.toca', tomar: 'item', entregar_a: 'items', metodo: 'agregar', limpiar: true }, { cuando: 'item.enter', tomar: 'item', entregar_a: 'items', metodo: 'agregar', limpiar: true }] };
function _linea(f){
  const p = f.props && typeof f.props === 'object' ? Object.keys(f.props).filter(function(k){ return !/^\(/.test(k); }).map(function(k){ return k + ' (' + f.props[k] + ')'; }) : [];
  return '- ' + f.id + ' [' + f.clase + ']: ' + String(f.description || '').slice(0, 220)
    + (f.eventos && f.eventos.length ? ' | eventos: ' + f.eventos.join(', ') : '')
    + (f.metodos && f.metodos.length ? ' | métodos: ' + f.metodos.join(', ') : '')
    + (p.length ? ' | props: ' + p.join('; ') : '');
}
function usables(cat){ return ((cat && cat.atomos) || []).filter(function(f){ return f.en_recetas !== false && f.estado !== 'retirado'; }).slice(0, LIMITE_CATALOGO); }
function prompt(cat, pedido, ejemplo){
  const sys = 'Sos el ARMADOR de una app que arma herramientas chicas en el chat juntando ÁTOMOS de un catálogo cerrado. '
    + 'Tu única salida es UN objeto JSON, sin texto antes ni después y sin ```.\n\n'
    + 'CATÁLOGO (los únicos átomos que existen; no inventes otros ni otros eventos, métodos o props):\n' + usables(cat).map(_linea).join('\n') + '\n\n'
    + 'FORMA DE UNA RECETA:\n{"id":"snake_case","nombre":"emoji + nombre corto","atomos":["superficie", …todos los que uses],'
    + '"pantalla":[{"id":"snake_case","atomo":"<átomo de pantalla>","props":{…solo las props que declara}}, …],'
    + '"enlaces":[{"cuando":"<id de pieza>.<evento>","tomar":"<id de pieza con método valor>","pasar_por":"<átomo lógico, opcional>","entregar_a":"<id de pieza>","metodo":"<método de esa pieza>","limpiar":true|false}]}\n'
    + 'REGLAS: «superficie» va siempre en atomos y nunca en pantalla. Cada enlace: cuando un evento de una pieza ocurre, se toma el valor de otra pieza, '
    + 'opcionalmente pasa por un átomo lógico (su método ejecutar) y se entrega con un método a otra pieza. Las cuentas, conversiones y resúmenes los hacen los átomos lógicos, nunca vos. '
    + 'Máximo 12 piezas y 16 enlaces. Textos cortos, en español rioplatense.\n'
    + 'Si para cumplir el pedido hace falta algo que NINGÚN átomo hace (GPS, cámara, mandar mensajes, internet…), NO lo simules: devolvé '
    + '{"falta":[{"atomo":"nombre_snake_case_del_atomo_que_faltaria","para":"qué haría"}],"porque":"una frase"}.\n'
    + 'Si el pedido no es una herramienta para usar (es una pregunta, un texto, una explicación o un consejo), devolvé {"no_es_herramienta":true}.'
    + (ejemplo ? '\n\nEJEMPLO de receta válida (la de la lista de tareas):\n' + JSON.stringify(ejemplo) : '');
  return { system: sys, user: 'Pedido del usuario: «' + String(pedido || '').slice(0, 200) + '». Devolvé solo el JSON.' };
}
function _slug(s){ return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40); }
function leer(txt){
  let s = String(txt || '').replace(/<think>[\s\S]*?<\/think>/gi, '').trim().replace(/^```(?:json)?\s*|\s*```$/g, '');
  const i = s.indexOf('{'), j = s.lastIndexOf('}');
  if (i < 0 || j <= i) return { tipo: 'ilegible' };
  let o; try { o = JSON.parse(s.slice(i, j + 1)); } catch(e){ return { tipo: 'ilegible' }; }
  if (!o || typeof o !== 'object') return { tipo: 'ilegible' };
  if (o.no_es_herramienta === true) return { tipo: 'no_es' };
  if (o.falta){
    const f = (Array.isArray(o.falta) ? o.falta : [o.falta]).map(function(x){ return typeof x === 'string' ? { atomo: x } : (x || {}); })
      .map(function(x){ return { atomo: _slug(x.atomo || x.id || x.nombre), para: String(x.para || x.hace || '').slice(0, 140) }; }).filter(function(x){ return x.atomo; }).slice(0, 4);
    return { tipo: 'falta', faltan: f, porque: String(o.porque || o.motivo || '').slice(0, 200) };
  }
  if (Array.isArray(o.pantalla)) return { tipo: 'receta', receta: o };
  return { tipo: 'ilegible' };
}
// lo que el modelo suele olvidar y no cambia el sentido: superficie y los átomos que sí usó. Nada más: lo demás lo juzga el validador.
function normalizar(r, cat, pedido){
  const ids = ((cat && cat.atomos) || []).map(function(a){ return a.id; });
  r.atomos = Array.isArray(r.atomos) ? r.atomos.filter(function(a){ return typeof a === 'string'; }) : [];
  const sumar = function(a){ if (typeof a === 'string' && ids.indexOf(a) >= 0 && r.atomos.indexOf(a) < 0) r.atomos.push(a); };
  sumar('superficie'); r.pantalla.forEach(function(p){ if (p) sumar(p.atomo); }); (Array.isArray(r.enlaces) ? r.enlaces : []).forEach(function(e){ if (e && e.pasar_por) sumar(e.pasar_por); });
  r.pantalla = r.pantalla.filter(function(p){ return !(p && p.atomo === 'superficie'); });
  r.id = 'auto_' + (_slug(r.id) || _slug(pedido) || 'herramienta').replace(/^auto_/, '');
  r.nombre = String(r.nombre || pedido || 'Herramienta').replace(/[<>]/g, '').slice(0, 60);
  delete r.pide;
  return r;
}
// el átomo que habría hecho falta, según lo que dijo el validador (un átomo inventado = el que falta)
function faltantesDeValidacion(mal){ return (mal || []).map(function(m){ const x = /falta el átomo «([^»]+)»/.exec(m); return x ? { atomo: _slug(x[1]), para: '' } : null; }).filter(Boolean); }
async function resolver(pedido, api){
  const cat = api.catalogo || {}, p = prompt(cat, pedido, api.ejemplo || EJEMPLO);
  const txt = await api.preguntar([{ role: 'user', content: p.user }], p.system);
  const l = leer(txt);
  if (l.tipo !== 'receta') return l;
  const r = normalizar(l.receta, cat, pedido), mal = api.validar(r, cat);
  if (mal.length){ const f = faltantesDeValidacion(mal); return f.length ? { tipo: 'falta', faltan: f, porque: 'la receta usaba piezas que no existen', mal: mal } : { tipo: 'invalida', mal: mal }; }
  return { tipo: 'receta', receta: r };
}
return { resolver: resolver, prompt: prompt, leer: leer, normalizar: normalizar, usables: usables };
};
if (typeof window !== 'undefined' && typeof window.__atomoNubeLlega === 'function') window.__atomoNubeLlega("autoensamble", "1.0", fabrica);
else if (typeof module !== 'undefined' && module.exports) module.exports = fabrica;
})();
