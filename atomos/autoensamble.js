/* ☁ ÁTOMO DE LA NUBE «autoensamble» v1.1 — GENERADO por armar.js desde nube/atomos/autoensamble/codigo.js. NO SE EDITA A MANO.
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
    + 'No agregues botones para lo que una pieza YA TRAE (cronometro, contador, tabla y word tienen los suyos). Para planillas con cuentas usá tabla; para dibujar, el valor de una tabla o lista se entrega a grafico (evento cambia → poner); para un archivo Word, a word. '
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
/* v60 — hallazgo de Darío (15/12): «ARMAME UN CRONÓMETRO» salió con 3 botones repetidos («Iniciar», «Pausar», «Reiniciar») al lado de los del
   propio cronómetro. La ficha ahora dice qué acciones YA TRAE una pieza (trae): un botón que solo dispara una de esas, o que no hace nada, sobra. */
function _redundantes(r, fi){
  if (!Array.isArray(r.enlaces)) return;
  const de = {}; r.pantalla.forEach(function(p){ if (p && p.id) de[p.id] = p.atomo; });
  const sobra = r.pantalla.filter(function(p){ if (!p || p.atomo !== 'boton') return false;
    const suyos = r.enlaces.filter(function(e){ return e && String(e.cuando || '').split('.')[0] === p.id; });
    if (!suyos.length) return r.pantalla.some(function(q){ return q && (fi(q.atomo).trae || []).length; });
    return suyos.every(function(e){ return !e.tomar && (fi(de[e.entregar_a]).trae || []).indexOf(e.metodo) >= 0; }); }).map(function(p){ return p.id; });
  if (!sobra.length) return;
  r.pantalla = r.pantalla.filter(function(p){ return !(p && sobra.indexOf(p.id) >= 0); });
  r.enlaces = r.enlaces.filter(function(e){ return !(e && sobra.indexOf(String(e.cuando || '').split('.')[0]) >= 0); });
  if (!r.pantalla.some(function(p){ return p && p.atomo === 'boton'; })) r.atomos = r.atomos.filter(function(a){ return a !== 'boton'; });
}
function normalizar(r, cat, pedido){
  const ids = ((cat && cat.atomos) || []).map(function(a){ return a.id; });
  r.atomos = Array.isArray(r.atomos) ? r.atomos.filter(function(a){ return typeof a === 'string'; }) : [];
  const fi = function(id){ return ((cat && cat.atomos) || []).find(function(a){ return a.id === id; }) || {}; };
  const sumar = function(a){ if (typeof a === 'string' && ids.indexOf(a) >= 0 && r.atomos.indexOf(a) < 0) r.atomos.push(a); };
  sumar('superficie'); r.pantalla.forEach(function(p){ if (p) sumar(p.atomo); }); (Array.isArray(r.enlaces) ? r.enlaces : []).forEach(function(e){ if (e && e.pasar_por) sumar(e.pasar_por); });
  r.pantalla = r.pantalla.filter(function(p){ return !(p && p.atomo === 'superficie'); });
  _redundantes(r, fi);
  r.atomos.slice().forEach(function(a){ (fi(a).usa || []).forEach(sumar); });   // v60: lo que un átomo usa (tabla → calcular) viene con él
  r.id = 'auto_' + (_slug(r.id) || _slug(pedido) || 'herramienta').replace(/^auto_/, '');
  r.nombre = String(r.nombre || pedido || 'Herramienta').replace(/[<>]/g, '').slice(0, 60);
  delete r.pide;
  return r;
}
// el átomo que habría hecho falta, según lo que dijo el validador (un átomo inventado = el que falta)
function faltantesDeValidacion(mal){ return (mal || []).map(function(m){ const x = /falta el átomo «([^»]+)»/.exec(m); return x ? { atomo: _slug(x[1]), para: '' } : null; }).filter(Boolean); }
/* v60 — hallazgo de Darío (15/12): «ARMAME UNA LISTA DE ASISTENCIA» → el motor no devolvió una receta legible y el pedido cayó a la charla, que
   FINGIÓ una lista de texto. Ahora, si el pedido es inequívoco (api.claro) y el motor lo niega o contesta otra cosa —o si la receta no pasa la
   validación—, se le pide UNA vez más con el error adentro. Si vuelve a fallar: «no_pudo», y la app lo dice; nunca va a la charla.
   api.alResponder recibe lo que contestó el motor, crudo, para poder diagnosticar. */
const PEGA = { no_es: 'dijiste que no es una herramienta, y SÍ lo es: el usuario quiere usarla, no leerla', ilegible: 'no era un objeto JSON completo (contestaste texto o quedó cortado)' };
async function resolver(pedido, api){
  const cat = api.catalogo || {}, p = prompt(cat, pedido, api.ejemplo || EJEMPLO); let ult = null;
  for (let n = 1; n <= 2; n++){
    let txt;
    try { txt = await api.preguntar([{ role: 'user', content: p.user }], p.system + (n === 1 ? '' : '\n\nATENCIÓN, SEGUNDO Y ÚLTIMO INTENTO: tu respuesta anterior no sirvió: ' + ult.pega + '. Devolvé SOLO la receta en JSON, corta y completa: tu respuesta empieza con { y termina con }.'), n); }
    catch(e){ if (n === 1) throw e; return Object.assign(ult.res, { segundo: String((e && e.message) || e) }); }
    const l = leer(txt); let res = l, pega = PEGA[l.tipo] || '';
    if (l.tipo === 'receta'){
      const r = normalizar(l.receta, cat, pedido), mal = api.validar(r, cat);
      if (!mal.length) res = { tipo: 'receta', receta: r, intentos: n };
      else { const f = faltantesDeValidacion(mal); res = f.length ? { tipo: 'falta', faltan: f, porque: 'la receta usaba piezas que no existen', mal: mal } : { tipo: 'invalida', mal: mal }; pega = f.length ? '' : 'la receta tenía errores: ' + mal.slice(0, 4).join('; '); }
    }
    try { if (api.alResponder) api.alResponder({ intento: n, lectura: res.tipo, crudo: String(txt || '') }); } catch(e){}
    if (!pega || (!api.claro && res.tipo !== 'invalida')) return res;
    if (n === 2) return res.tipo === 'invalida' ? res : { tipo: 'no_pudo', motivo: res.tipo };
    ult = { pega: pega, res: res.tipo === 'invalida' ? res : { tipo: 'no_pudo', motivo: res.tipo } };
  }
}
return { resolver: resolver, prompt: prompt, leer: leer, normalizar: normalizar, usables: usables };
};
if (typeof window !== 'undefined' && typeof window.__atomoNubeLlega === 'function') window.__atomoNubeLlega("autoensamble", "1.1", fabrica);
else if (typeof module !== 'undefined' && module.exports) module.exports = fabrica;
})();
