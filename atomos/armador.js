/* ☁ ÁTOMO DE LA NUBE «armador» v1.1 — GENERADO por armar.js desde nube/atomos/armador/codigo.js. NO SE EDITA A MANO.
   Lo trae el cargador del núcleo (organos/cargador) cuando un pedido lo necesita, y lo suelta al terminar. */
(function(){
var fabrica = function(){
/* ☁ ÁTOMO LÓGICO «armador» (v40-nube, 23/11/2026 · v50 15/12/2026) — el que ENSAMBLA una herramienta desde una receta JSON.
   Vive en la nube como cualquier átomo: el núcleo lo trae solo cuando piden una herramienta, y lo suelta al desarmarla.
   1) lee la receta; 2) la VALIDA contra el catálogo (ningún átomo inventado, ningún evento o método que el átomo no
   declare: la receta describe, nunca trae código); 3) trae sus átomos; 4) arma la pantalla y los enlaces; 5) devuelve la
   herramienta lista para que el núcleo la muestre y la desarme. Si algo falla, suelta lo que trajo y lo dice.
   v50: «armarReceta» arma una receta que ya está en la mano (la que escribió el motor en el AUTOENSAMBLE, una guardada por el
   usuario o la de una herramienta bajada a la compu). Como esa receta puede venir del modelo, la validación es más dura:
   topes de tamaño, solo props que la ficha declara y con datos planos (nunca funciones ni HTML que se ejecute: los átomos los
   ponen como texto), y ningún átomo que su ficha marque «en_recetas: false» (el propio armador, el exportador…). */
const TOPES = { atomos: 12, pantalla: 14, enlaces: 16, bytes: 9000, texto: 160, lista: 60 };
function _plano(v, hondo){
  if (v === null || typeof v === 'boolean') return true;
  if (typeof v === 'number') return isFinite(v);
  if (typeof v === 'string') return v.length <= TOPES.texto;
  if (hondo > 3) return false;
  if (Array.isArray(v)) return v.length <= TOPES.lista && v.every(function(x){ return _plano(x, hondo + 1); });
  if (typeof v === 'object') return Object.keys(v).length <= 12 && Object.keys(v).every(function(k){ return /^[a-z_][a-z0-9_]{0,30}$/i.test(k) && _plano(v[k], hondo + 1); });
  return false;
}
function validar(r, cat){
  const mal = [], fi = function(id){ return (cat.atomos || []).find(function(a){ return a.id === id; }); };
  if (!r || typeof r !== 'object' || !Array.isArray(r.atomos) || !Array.isArray(r.pantalla)) return ['la receta no tiene forma de receta'];
  let largo = 0; try { largo = JSON.stringify(r).length; } catch(e){ return ['la receta no es JSON plano']; }
  if (largo > TOPES.bytes) mal.push('la receta es demasiado grande (' + largo + ' caracteres; el tope es ' + TOPES.bytes + ')');
  if (r.atomos.length > TOPES.atomos || r.pantalla.length > TOPES.pantalla || (Array.isArray(r.enlaces) ? r.enlaces.length : 0) > TOPES.enlaces) mal.push('la receta pasa los topes (' + TOPES.atomos + ' átomos, ' + TOPES.pantalla + ' piezas, ' + TOPES.enlaces + ' enlaces)');
  if (r.enlaces !== undefined && !Array.isArray(r.enlaces)){ mal.push('los enlaces no son una lista'); return mal; }
  r.atomos.forEach(function(a){ const f = fi(a); if (!f) mal.push('falta el átomo «' + a + '» en el catálogo'); else if (f.en_recetas === false) mal.push('el átomo «' + a + '» no se usa dentro de una receta'); });
  if (r.atomos.indexOf('superficie') < 0) mal.push('no tiene superficie');
  const ids = {};
  r.pantalla.forEach(function(p){ p = p || {}; const f = fi(p.atomo); if (!/^[a-z_][a-z0-9_]*$/.test(p.id || '') || ids[p.id] || r.atomos.indexOf(p.atomo) < 0 || !f || f.clase !== 'pantalla' || f.rol === 'superficie') mal.push('la pieza «' + p.id + '» no es válida'); ids[p.id] = f;
    if (p.props !== undefined){
      if (!p.props || typeof p.props !== 'object' || Array.isArray(p.props) || !_plano(p.props, 0)) mal.push('la pieza «' + p.id + '» trae props que no son datos planos');
      else if (f && f.props) Object.keys(p.props).forEach(function(k){ if (!Object.prototype.hasOwnProperty.call(f.props, k)) mal.push('la pieza «' + p.id + '» trae la prop «' + k + '», que «' + p.atomo + '» no declara'); });
    } });
  (r.enlaces || []).forEach(function(e, k){
    e = e || {};
    const o = String(e.cuando || '').split('.'), lg = fi(e.pasar_por);
    if (!ids[o[0]] || (ids[o[0]].eventos || []).indexOf(o[1]) < 0) mal.push('enlace ' + (k + 1) + ': evento que no existe');
    if (e.tomar && (!ids[e.tomar] || ids[e.tomar].metodos.indexOf('valor') < 0)) mal.push('enlace ' + (k + 1) + ': no hay de dónde tomar');
    if (e.pasar_por && (r.atomos.indexOf(e.pasar_por) < 0 || !lg || lg.clase !== 'lógica' || lg.en_recetas === false || (lg.metodos || []).indexOf('ejecutar') < 0)) mal.push('enlace ' + (k + 1) + ': átomo lógico que no está');
    if (!ids[e.entregar_a] || ids[e.entregar_a].metodos.indexOf(e.metodo || 'poner') < 0) mal.push('enlace ' + (k + 1) + ': método que no existe');
  });
  return mal;
}
async function armarReceta(r, api){
  const mal = validar(r, api.catalogo || {});
  if (mal.length){ const e = new Error('la receta no pasó la validación: ' + mal.join('; ')); e.validacion = mal; throw e; }
  const traidos = [];
  try { for (const a of r.atomos){ await api.traer(a); traidos.push(a); } }
  catch(e){ traidos.forEach(api.soltar); throw e; }
  const A = function(id){ return api.cargados[id].inst; }, P = {};
  const sup = A('superficie').crear({ id: r.id, titulo: r.nombre, suelta: !!api.suelta, nota: api.nota || ('Armada con ' + r.atomos.length + ' átomos de la nube (' + r.atomos.join(', ') + '). «💾 a mi compu» la baja como un archivo que anda solo; cuando no la necesites, «✕ desarmar»: se suelta todo y no queda nada instalado.') });
  r.pantalla.forEach(function(p){ P[p.id] = A(p.atomo).crear(p.props || {}); sup.cuerpo.appendChild(P[p.id].nodo); });
  (r.enlaces || []).forEach(function(e){
    const o = e.cuando.split('.');
    P[o[0]].on(o[1], function(){
      let v = e.tomar ? P[e.tomar].valor() : '';
      if (e.pasar_por) v = A(e.pasar_por).ejecutar(v);
      P[e.entregar_a][e.metodo || 'poner'](v);
      if (e.limpiar && e.tomar && P[e.tomar].limpiar) P[e.tomar].limpiar();
    });
  });
  return { id: r.id, nombre: r.nombre, nodo: sup.nodo, atomos: r.atomos.slice(), receta: r, alCerrar: sup.alCerrar, alGuardar: sup.alGuardar || function(){} };
}
async function armar(rf, api){
  const r = await api.tope(fetch(api.base + rf.archivo + '?v=' + encodeURIComponent(rf.huella || ''), { cache: 'no-cache' }).then(function(x){ if (!x.ok) throw new Error('HTTP ' + x.status); return x.json(); }), 6000);
  return armarReceta(r, api);
}
return { armar: armar, armarReceta: armarReceta, validar: validar, topes: TOPES };
};
if (typeof window !== 'undefined' && typeof window.__atomoNubeLlega === 'function') window.__atomoNubeLlega("armador", "1.1", fabrica);
else if (typeof module !== 'undefined' && module.exports) module.exports = fabrica;
})();
