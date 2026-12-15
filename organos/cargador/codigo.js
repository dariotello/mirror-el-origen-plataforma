/* ══════════ v40-nube (23/11/2026) — EL CARGADOR DE LA NUBE: traer · usar · soltar ══════════  (v50 15/12/2026: 💾 · ⭐ autoensamble · 🧠 lo que faltó, al final)
   Darío (22/11): «…QUE LA APP OPEREN EN LA NUBE ARMANDO Y DESARMANDO LO QUE EL USUARIO NECESITA Y SE LO TRAE, CUANDO EL
   USUARIO NO LO NECESITA MÁS SE DESENSAMBLA…». El index arranca SIN piezas: los átomos y las recetas viven en atomos/
   (los publica armar.js). Un dato de agenda: se trae el átomo, contesta y se suelta al fin del turno. Una herramienta:
   se trae el átomo «armador», que valida la receta y la arma; «✕ desarmar» suelta todo. Sin red: se dice de frente. */
const ATOMOS_NUBE = { base: 'atomos/', catalogo: null, estadoCatalogo: 'sin leer', cargados: {}, fabricas: {}, registro: [], herramientas: [], _leyendo: null };
window.__atomoNubeLlega = function(id, v, fab){ if (typeof fab === 'function') ATOMOS_NUBE.fabricas[id] = fab; };
function _nubeTope(p, ms){ let t; return Promise.race([p, new Promise(function(_, no){ t = setTimeout(function(){ no(new Error('tardó demasiado')); }, ms); })]).finally(function(){ clearTimeout(t); }); }
function nubeCatalogo(){
  const N = ATOMOS_NUBE;
  if (N.estadoCatalogo === 'leído') return Promise.resolve(N.catalogo);
  return N._leyendo || (N._leyendo = _nubeTope(fetch(N.base + 'catalogo.json', { cache: 'no-cache' }), 6000)
    .then(function(r){ if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function(c){ if (!c || !Array.isArray(c.atomos)) throw new Error('vino sin forma'); N.catalogo = c; N.estadoCatalogo = 'leído'; try { localStorage.setItem('mirror_nube_catalogo', JSON.stringify(c)); } catch(e){} })
    .catch(function(e){ N.estadoCatalogo = 'no llegó: ' + ((e && e.message) || e); // el respaldo: la última ficha leída (solo fichas, unos KB)
      if (!N.catalogo) try { const g = JSON.parse(localStorage.getItem('mirror_nube_catalogo') || 'null'); if (g && Array.isArray(g.atomos)) N.catalogo = g; } catch(_){ } })
    .then(function(){ N._leyendo = null; return N.catalogo; }));
}
function nubeFicha(id){ const c = ATOMOS_NUBE.catalogo; return (c && c.atomos.find(function(a){ return a.id === id; })) || null; }
function nubeTraer(id){
  const N = ATOMOS_NUBE, f = nubeFicha(id);
  if (!f) return Promise.reject(new Error('«' + id + '» no está en el catálogo'));
  if (N.cargados[id]) return Promise.resolve(N.cargados[id]);
  return new Promise(function(si, no){
    const s = document.createElement('script'), tope = setTimeout(function(){ fin(new Error('tardó demasiado')); }, 8000);
    s.src = N.base + f.archivo + '?v=' + encodeURIComponent(f.huella || ''); s.setAttribute('data-atomo-nube', id);
    function fin(err){
      clearTimeout(tope); s.onload = s.onerror = null;
      const fab = N.fabricas[id]; delete N.fabricas[id]; let inst = null;
      if (!err && typeof fab !== 'function') err = new Error('llegó sin su fábrica');
      if (!err) try { inst = fab() || {}; } catch(e){ err = e; }
      if (err){ s.remove(); return no(err); }
      N.cargados[id] = { id: id, ficha: f, inst: inst, script: s, regla: null };
      N.registro.push({ id: id, trajo: Date.now(), solto: 0 }); if (N.registro.length > 60) N.registro.shift();
      si(N.cargados[id]);
    }
    s.onload = function(){ fin(null); }; s.onerror = function(){ fin(new Error('no llegó, ¿sin red?')); };
    document.head.appendChild(s);
  });
}
function nubeSoltar(id){
  const N = ATOMOS_NUBE, c = N.cargados[id]; if (!c) return;
  const i = c.regla ? ACTUA_CMDS.indexOf(c.regla) : -1; if (i >= 0) ACTUA_CMDS.splice(i, 1);
  if (c.script) c.script.remove();
  delete N.cargados[id];
  const r = N.registro.filter(function(x){ return x.id === id && !x.solto; }).pop(); if (r) r.solto = Date.now();
}
// en la fila: en su «hueco» si dejó uno en las manos (así conserva su lugar de siempre); si no, detrás de la regla de piezas
function _nubeEnFila(id, regla){ const h = ACTUA_CMDS.findIndex(function(c){ return c.hueco === id; }); ACTUA_CMDS.splice(h >= 0 ? h : ACTUA_CMDS.findIndex(function(c){ return c.nucleo === 'piezas'; }) + 1, 0, regla); return regla; }
function _nubeNombre(f){ return String((f && f.nombre) || '').replace(/\s*\(.*\)\s*$/, ''); }
// las manos: antes de las reglas se traen los átomos cuya «pista» coincide; al terminar el turno se sueltan
async function nubePrepararManos(text){
  try {
    if ((typeof mode !== 'undefined' && mode !== 'mirror') || (typeof CONFIG !== 'undefined' && CONFIG.cap && CONFIG.cap.actua === false)) return;
    const t = String(text || ''); if (!t.trim() || t.length > 220) return;
    const cat = await nubeCatalogo(); if (!cat) return;
    for (const f of cat.atomos.filter(function(a){ return a.se_ensambla_en === 'manos' && a.pista && new RegExp(a.pista, 'i').test(t); })){
      const n = _nubeNombre(f);
      try {
        const c = await nubeTraer(f.id), inst = c.inst;
        if (!c.regla) c.regla = _nubeEnFila(f.id, { atomo: f.id, nube: true,
          re: { source: 'nube:' + f.id, exec: function(x){ if (piezaDespierta(f.id)) return inst.regla.re.exec(x); return inst.entender && inst.entender(x, true) ? Object.assign([String(x)], { dormida: true }) : null; }, test: function(x){ return !!this.exec(x); } },
          run: function(m){ return m.dormida ? '⚪ Eso lo contesta la pieza «' + n + '», y está dormida en este dispositivo: no te doy el dato. Despertala con «despertá la pieza de ' + n.toLowerCase().replace(/^dato de /, '') + '».' : inst.regla.run(m); } });
      } catch(e){
        try { regError('nube:traer:' + f.id, e); } catch(_){ }
        const re = f.aviso_si && new RegExp(f.aviso_si, 'i');   // sin el átomo, el aviso solo toma lo que seguro era suyo
        if (re && re.test(t) && piezaDespierta(f.id)) ATOMOS_NUBE.cargados['aviso:' + f.id] = { regla: _nubeEnFila(f.id, { atomo: f.id, re: re,
          run: function(){ return 'Para contestarte eso tengo que traer de la nube la pieza «' + n + '», y no llegó (' + e.message + '). No te invento el dato: probá de nuevo con conexión.'; } }) };
      }
    }
  } catch(e){ try { regError('nube:preparar', e); } catch(_){ } }
}
// v40-ordenes (01/12): puede haber VARIAS herramientas armadas a la vez (pedidas en un mismo mensaje). Un átomo se suelta solo
// cuando ninguna herramienta viva lo usa (superficie, campo y botón son compartidos).
function _nubeEnUso(id){ return ATOMOS_NUBE.herramientas.some(function(h){ return h.atomos.indexOf(id) >= 0; }); }
function nubeSoltarManos(){ Object.keys(ATOMOS_NUBE.cargados).forEach(function(id){ if (!_nubeEnUso(id)) nubeSoltar(id); }); }
// lo que sobra de un mensaje doble («dormí la pieza de agenda, ¿me pasás el mail de Laura?»): lo prueban las reglas en fila
function nubeResolverResto(resto){ for (const c of ACTUA_CMDS){ if (c.nucleo === 'piezas' || !c.re) continue; const m = c.re.exec(resto); if (m) return c.run(m); } return null; }
// las herramientas: el ARMADOR también vive en la nube; se trae solo cuando piden una
function nubeDesarmarUna(h){ const H = ATOMOS_NUBE.herramientas, i = H.indexOf(h); if (i < 0) return null; H.splice(i, 1); h.nodo.remove(); h.atomos.forEach(function(id){ if (!_nubeEnUso(id)) nubeSoltar(id); }); return h; }
function nubeDesarmar(){ const H = ATOMOS_NUBE.herramientas.slice(); H.forEach(nubeDesarmarUna); return H.length ? H[H.length - 1] : null; }
function _nubeChau(h){ return '🧹 Desarmé «' + h.nombre + '»: solté ' + h.atomos.length + ' átomos y liberé la memoria.'; }
const NUBE_CERRAR_RE = /^\s*(?:cerr[aá]|desarm[aá]|sac[aá]|quit[aá])(?:la|lo)?\s+(?:la\s+|el\s+)?(?:calculadora|lista(?:\s+de\s+\w+)?|herramienta|cron[oó]metro|temporizador|contador|conversor|planilla(?:\s+de\s+\w+)?|bloc(?:\s+de\s+notas)?)\s*[.!?]*\s*$/i;
function _nubeNorm(t){ return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
function _nubeCerrarCual(t){ const H = ATOMOS_NUBE.herramientas; if (/calculadora/i.test(t)) return H.filter(function(h){ return h.id === 'calculadora'; }); if (/lista/i.test(t) && !/asistencia/i.test(t)) return H.filter(function(h){ return h.id === 'lista'; });
  // v50: las autoensambladas se cierran por su nombre («cerrá el cronómetro»)
  const m = /(cron[oó]metro|temporizador|contador|conversor|planilla|bloc|asistencia)/i.exec(t); if (m){ const k = _nubeNorm(m[1]).slice(0, 6); const x = H.filter(function(h){ return _nubeNorm(h.nombre).indexOf(k) >= 0; }); if (x.length) return x; }
  return H.slice(); }
async function nubeHerramienta(text, opc){
  if (typeof mode !== 'undefined' && mode !== 'mirror') return false;
  const t = String(text || '').trim(), cierra = NUBE_CERRAR_RE.test(t), sumar = !!(opc && opc.sumar);
  let rf = null, resp, h;
  let propia = null;
  if (!cierra){ if (!t || t.length > 90) return false; const cat = await nubeCatalogo(); rf = cat && (cat.recetas || []).find(function(x){ return new RegExp(x.pide, 'i').test(t); });
    if (!rf){ propia = nubePropiaPara(t); if (!propia) return false; rf = { id: propia.receta.id, nombre: propia.receta.nombre }; } }
  addMsg('user', t);
  if (cierra){ const cuales = _nubeCerrarCual(t); cuales.forEach(nubeDesarmarUna); resp = cuales.length ? cuales.map(_nubeChau).join('\n') : 'No tengo ninguna herramienta armada ahora.'; h = null; }
  else try {
    // sola, una por vez (la nueva reemplaza a la anterior); pedidas juntas en un mensaje, quedan todas (sin repetir la misma)
    if (sumar) ATOMOS_NUBE.herramientas.filter(function(x){ return x.id === rf.id; }).forEach(nubeDesarmarUna); else nubeDesarmar();
    const a = await nubeTraer('armador');
    h = propia ? await a.inst.armarReceta(JSON.parse(JSON.stringify(propia.receta)), _nubeApiArmado()) : await a.inst.armar(rf, _nubeApiArmado());
    _nubeMontar(h);
    resp = propia ? '🧩 Te armé «' + h.nombre + '», la que guardaste, con ' + (h.atomos.length - 1) + ' átomos de la nube (sin preguntarle nada al motor): la tenés acá abajo. «💾 a mi compu» la baja; «✕ desarmar» la suelta.'
      : '🧩 Te armé «' + h.nombre + '» con ' + (h.atomos.length - 1) + ' átomos de la nube: la tenés acá abajo. «💾 a mi compu» la baja como un archivo que anda solo; cuando no la necesites, tocá «✕ desarmar».';
  } catch(e){ h = null; if (!_nubeEnUso('armador')) nubeSoltar('armador'); try { regError('nube:armar', e); } catch(_){ } resp = 'Quise armarte «' + rf.nombre + '» con las piezas de la nube y no pude (' + ((e && e.message) || e) + '). No te muestro algo a medias.'; }
  addMsg('mirror', resp);
  if (h){ const chat = document.getElementById('chat'); chat.appendChild(h.nodo); chat.scrollTop = chat.scrollHeight; }
  try { history.push({ role: 'user', content: t }, { role: 'assistant', content: resp }); hablar(resp); } catch(e){}
  try { setButtonsBusy(false); } catch(e){}
  return true;
}
/* ══════════ v50 (15/12/2026) — LA PLATAFORMA VUELA ══════════
   Darío (14/12): «NECESITO QUE PASEMOS A LA V50, QUE VUELE LITERALMENTE ES HORA QUE SE TOME EN SERIO, YA NO ES UN JUGUETE ES UNA APP
   DE BANGUARDIA, SE ENTENDIÓ!». Tres capacidades, todas con átomos de la nube (el núcleo solo los trae y los suelta):
   💾 «a mi compu»: el átomo «exportar» baja la herramienta como un HTML que anda solo con doble clic y sin internet. La app no
       guarda copia: el archivo se le entrega al navegador y listo.
   ⭐ AUTOENSAMBLE EN VIVO: «armame una lista de asistencia» no tiene receta → el átomo «autoensamble» le pide al motor una receta
       con SOLO los átomos del catálogo; el armador la VALIDA contra las fichas y la arma. Del modelo no se ejecuta nada. «guardala»
       la deja guardada en este dispositivo (la próxima vez se arma sin el motor) y 💾 la baja.
   🧠 LO QUE FALTÓ: si ningún átomo hace lo que se pidió («armame un GPS»), se dice de frente y queda anotado en este dispositivo.
       «¿qué te faltó?» muestra el registro y PROPONE el átomo que más se pidió; «acepto la propuesta» lo deja aceptado para la
       próxima actualización. La app propone: no se reescribe sola. */
function _nubeApiArmado(){ return { base: ATOMOS_NUBE.base, catalogo: ATOMOS_NUBE.catalogo, traer: nubeTraer, soltar: function(id){ if (!_nubeEnUso(id)) nubeSoltar(id); }, cargados: ATOMOS_NUBE.cargados, tope: _nubeTope }; }
function _nubeMontar(h){
  h.atomos.push('armador'); ATOMOS_NUBE.herramientas.push(h);
  h.alCerrar(function(){ const x = nubeDesarmarUna(h); if (x) addMsg('mirror', _nubeChau(x)); });
  h.alGuardar(function(){ nubeExportar(h); });
  return h;
}
function _nubeLeerLS(k, def){ try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? def : v; } catch(e){ return def; } }
function _nubeGuardarLS(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e){ return false; } }
// 💾 — baja la herramienta: trae «exportar», junta el código servido de sus átomos (el mismo archivo de la nube) y lo entrega al navegador
async function nubeExportar(h){
  let msg;
  try {
    if (!h || !h.receta) throw new Error('esta herramienta no tiene receta para bajar');
    const ex = await nubeTraer('exportar'), ids = h.receta.atomos.concat(['armador']).filter(function(x, i, a){ return a.indexOf(x) === i; }), cod = {};
    for (const id of ids){ const f = nubeFicha(id); if (!f) throw new Error('«' + id + '» no está en el catálogo');
      cod[id] = await _nubeTope(fetch(ATOMOS_NUBE.base + f.archivo + '?v=' + encodeURIComponent(f.huella || ''), { cache: 'force-cache' }).then(function(r){ if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); }), 8000); }
    const nombre = ex.inst.nombreArchivo(h.nombre);
    const html = ex.inst.html({ receta: h.receta, codigos: cod, fichas: (ATOMOS_NUBE.catalogo || {}).atomos || [], app: (typeof CONFIG !== 'undefined' && CONFIG.appName) || 'MIRROR', build: (typeof APP_BUILD !== 'undefined' ? APP_BUILD : ''), cuando: new Date().toLocaleDateString('es-AR') });
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' })), a = document.createElement('a');
    a.href = url; a.download = nombre; a.style.display = 'none'; document.body.appendChild(a); a.click();
    setTimeout(function(){ try { URL.revokeObjectURL(url); a.remove(); } catch(e){} }, 4000);
    msg = '💾 Te bajé «' + h.nombre + '» como «' + nombre + '» (' + Math.round(html.length / 1024) + ' KB). Abrilo con doble clic: anda solo, sin internet y sin la app. Yo no me quedo con copia.';
  } catch(e){ try { regError('nube:exportar', e); } catch(_){ } msg = 'Quise bajarte «' + ((h && h.nombre) || 'la herramienta') + '» y no pude (' + ((e && e.message) || e) + '). No te bajo algo a medias.'; }
  finally { if (!_nubeEnUso('exportar')) nubeSoltar('exportar'); }
  addMsg('mirror', msg);
  return msg;
}
// recetas propias: las que el usuario guardó con «guardala» (en este dispositivo; se arman sin preguntarle al motor)
const NUBE_PROPIAS_LS = 'mirror_recetas_propias', NUBE_FALTO_LS = 'mirror_faltantes';
function nubePropiaPara(t){ const n = _nubeNorm(t); return (_nubeLeerLS(NUBE_PROPIAS_LS, []) || []).find(function(x){ return x && x.pedido === n && x.receta && Array.isArray(x.receta.pantalla); }) || null; }
// 🧠 el registro de lo que faltó (en este dispositivo, inspeccionable con «¿qué te faltó?»)
function nubeFaltoRegistrar(pedido, faltan, porque){
  const R = _nubeLeerLS(NUBE_FALTO_LS, { pedidos: [], aceptadas: [] }) || { pedidos: [], aceptadas: [] };
  R.pedidos = (R.pedidos || []).concat([{ cuando: new Date().toISOString(), pedido: String(pedido || '').slice(0, 120), faltan: (faltan || []).map(function(f){ return { atomo: f.atomo, para: f.para || '' }; }), porque: String(porque || '').slice(0, 160) }]).slice(-50);
  _nubeGuardarLS(NUBE_FALTO_LS, R); return R;
}
function nubeFaltoPropuesta(){
  const R = _nubeLeerLS(NUBE_FALTO_LS, { pedidos: [] }) || { pedidos: [] }, cuenta = {};
  (R.pedidos || []).forEach(function(p){ (p.faltan || []).forEach(function(f){ if (!f.atomo) return; const c = cuenta[f.atomo] || (cuenta[f.atomo] = { atomo: f.atomo, veces: 0, para: '', pedidos: [] }); c.veces++; if (!c.para && f.para) c.para = f.para; if (c.pedidos.indexOf(p.pedido) < 0) c.pedidos.push(p.pedido); }); });
  const orden = Object.keys(cuenta).map(function(k){ return cuenta[k]; }).sort(function(a, b){ return b.veces - a.veces; });
  return { registro: R, orden: orden, propuesta: orden[0] || null };
}
const NUBE_AUTO_RE = /^\s*(?:che,?\s*)?(?:arm[aá](?:me)?|cre[aá](?:me)?|constru[ií](?:me)?|ensambl[aá](?:me)?|hac[eé]me\s+(?:una?\s+)?(?:herramienta|app|aplicaci[oó]n)(?:\s+(?:de|para|que))?)\s+(?:(?:una?|el|la|mi)\s+)?(.{3,80}?)\s*[.!?]*\s*$/i;
/* lo que se ARMA con palabras, no con piezas («armame un resumen», «un plan de estudio», «una lista de 5 películas»): eso es de la charla
   y ni se le pregunta al motor (cuida el cupo del minuto). La red de pruebas lo cazó el 15/12 (t_1023 y t_1201). */
const NUBE_AUTO_TEXTO_RE = /^(?:\d+\s+)?(?:res[uú]men|plan\b|planificaci|texto|estudio|informe|ensayo|cuento|poema|poes[ií]a|gui[oó]n|mensaje|mail|e-?mail|correo|carta|discurso|explicaci|redacci|p[aá]rrafo|historia|chiste|rutina|dieta|men[uú]\b|receta\s+de|clase\s+(?:de|sobre|para)|presentaci|diapositiva|esquema|mapa\s+conceptual|cuadro\s+(?:sin[oó]ptico|comparativo)|lista\s+(?:de|con)\s+(?:\d+|pel[ií]culas|libros|canciones|series|ideas|nombres\s+para|preguntas|ejercicios|consejos|recomendaciones|frases|temas)|preguntas?\b|ejercicios?\b|examen|evaluaci|consigna|justificaci|nota\s+(?:de|para)|resoluci|respuesta|propuesta|proyecto\s+de|art[ií]culo|post|publicaci|tweet|bio\b|curr[ií]culum|cv\b)/i;
const NUBE_FALTO_RE = /^\s*¿?\s*(?:qu[eé]\s+(?:[aá]tomos?\s+|piezas?\s+)?te\s+(?:falt(?:[oó]|an|aron)|hace\s+falta|hicieron\s+falta)(?:\s+para\s+armar)?|qu[eé]\s+no\s+pudiste\s+armar|(?:mostrame\s+)?(?:el\s+)?registro\s+de\s+(?:lo\s+que\s+)?(?:te\s+)?falt[oó])\s*\??\s*$/i;
const NUBE_ACEPTO_RE = /^\s*(?:acepto|acept[aá]|aprobada|apruebo|dale\s+con)\s+(?:la\s+)?propuesta\s*[.!]*\s*$/i;
const NUBE_GUARDALA_RE = /^\s*guard[aá](?:la|lo|me\s*la)(?:\s+(?:la\s+|esa\s+)?(?:receta|herramienta))?\s*[.!]*\s*$/i;
function _nubeResponder(t, resp, nodo){
  addMsg('user', t); addMsg('mirror', resp);
  if (nodo){ const chat = document.getElementById('chat'); chat.appendChild(nodo); chat.scrollTop = chat.scrollHeight; }
  try { history.push({ role: 'user', content: t }, { role: 'assistant', content: resp }); hablar(resp); } catch(e){}
  try { setButtonsBusy(false); } catch(e){}
  return true;
}
function _nubeLista(a){ return a.map(function(x){ return '«' + x + '»'; }).join(', '); }
async function nubeAutoensamble(text){
  if (typeof mode !== 'undefined' && mode !== 'mirror') return false;
  const t = String(text || '').trim(); if (!t || t.length > 120) return false;
  if (NUBE_FALTO_RE.test(t)){
    const P = nubeFaltoPropuesta(), ped = (P.registro.pedidos || []);
    if (!ped.length) return _nubeResponder(t, '🧠 Todavía no me faltó nada: todo lo que me pediste armar lo pude armar con los átomos que tengo (o era charla).');
    const ult = ped.slice(-5).reverse().map(function(p){ return '• «' + p.pedido + '» → faltó ' + (p.faltan.length ? _nubeLista(p.faltan.map(function(f){ return f.atomo; })) : 'una pieza') + (p.porque ? ' (' + p.porque + ')' : ''); }).join('\n');
    const pr = P.propuesta, ya = (P.registro.aceptadas || []).some(function(a){ return a.atomo === pr.atomo; });
    return _nubeResponder(t, '🧠 Lo que me faltó (' + ped.length + ' pedido' + (ped.length === 1 ? '' : 's') + ', anotados en este dispositivo):\n' + ult
      + '\n\n💡 Propuesta: sumar el átomo «' + pr.atomo + '»' + (pr.para ? ' (' + pr.para + ')' : '') + ': lo necesitaron ' + pr.veces + ' pedido' + (pr.veces === 1 ? '' : 's') + ' (' + _nubeLista(pr.pedidos.slice(0, 3)) + ').'
      + (ya ? ' Ya la aceptaste: queda para la próxima actualización.' : ' Si te sirve, decime «acepto la propuesta» y queda anotada para la próxima actualización. No me reescribo sola: el átomo lo construye la actualización, con su ficha y su banco.'));
  }
  if (NUBE_ACEPTO_RE.test(t)){
    const P = nubeFaltoPropuesta(); if (!P.propuesta) return _nubeResponder(t, 'No tengo ninguna propuesta abierta: todavía no me faltó ningún átomo.');
    const R = P.registro; R.aceptadas = (R.aceptadas || []).filter(function(a){ return a.atomo !== P.propuesta.atomo; }).concat([{ atomo: P.propuesta.atomo, para: P.propuesta.para, cuando: new Date().toISOString() }]); _nubeGuardarLS(NUBE_FALTO_LS, R);
    return _nubeResponder(t, '✅ Anotado: el átomo «' + P.propuesta.atomo + '» queda aceptado para la próxima actualización. Lo construye la actualización, con su ficha y su banco de pruebas; yo no me reescribo sola.');
  }
  if (NUBE_GUARDALA_RE.test(t)){
    const u = ATOMOS_NUBE.ultimaAuto;
    if (!u) return _nubeResponder(t, 'No tengo una herramienta que haya armado yo recién para guardar. Las del catálogo (calculadora, científica, lista) ya están siempre.');
    const L = (_nubeLeerLS(NUBE_PROPIAS_LS, []) || []).filter(function(x){ return x && x.pedido !== u.pedido; }).concat([{ pedido: u.pedido, receta: u.receta, cuando: new Date().toISOString() }]).slice(-20);
    if (!_nubeGuardarLS(NUBE_PROPIAS_LS, L)) return _nubeResponder(t, 'No pude guardarla en este dispositivo (el navegador no me deja). Con «💾 a mi compu» igual te la podés llevar.');
    return _nubeResponder(t, '💾 Guardé la receta de «' + u.receta.nombre + '» en este dispositivo: la próxima vez que me digas «' + u.texto + '» la armo al toque, sin preguntarle al motor. (Es solo la receta, una descripción de qué átomos usa: nada de código.)');
  }
  const m = NUBE_AUTO_RE.exec(t); if (!m || NUBE_AUTO_TEXTO_RE.test(m[1])) return false;
  const cat = await nubeCatalogo(); if (!cat) return false;
  try { setButtonsBusy(true); } catch(e){}
  let r, resp, h = null;
  try {
    const au = await nubeTraer('autoensamble'), ar = await nubeTraer('armador');
    r = await au.inst.resolver(t, { catalogo: cat, validar: ar.inst.validar, preguntar: function(msgs, sys){ return callGroq(msgs, sys, 1400, 0.2); } });
  } catch(e){ try { regError('nube:autoensamble', e); } catch(_){ }
    if (!_nubeEnUso('armador')) nubeSoltar('armador'); nubeSoltar('autoensamble');
    return _nubeResponder(t, 'Para armarte algo que no está en mi catálogo le pido la receta al motor de IA, y no contestó (' + ((e && e.message) || e) + '). No te invento nada: probá de nuevo en un rato. Las que tengo de fábrica (calculadora, científica, lista de tareas) las armo igual.'); }
  nubeSoltar('autoensamble');
  // no es una herramienta, o el motor contestó otra cosa que una receta (charló): sigue la charla de siempre, sin armar nada
  if (r.tipo === 'no_es' || r.tipo === 'ilegible'){ if (!_nubeEnUso('armador')) nubeSoltar('armador'); try { setButtonsBusy(false); } catch(e){} return false; }
  if (r.tipo === 'falta'){
    if (!_nubeEnUso('armador')) nubeSoltar('armador');
    nubeFaltoRegistrar(t, r.faltan, r.porque);
    const fa = r.faltan.map(function(f){ return '«' + f.atomo + '»' + (f.para ? ' (' + f.para + ')' : ''); }).join(', ');
    return _nubeResponder(t, '🧩 No te puedo armar «' + m[1] + '» de verdad: me falta ' + (r.faltan.length > 1 ? 'los átomos ' : 'el átomo ') + fa + '. Ninguna pieza de mi catálogo hace eso, y no lo voy a simular' + (r.porque ? ' (' + r.porque.replace(/\.$/, '') + ')' : '') + '. Lo anoté: con «¿qué te faltó?» ves el registro y mi propuesta.');
  }
  if (r.tipo !== 'receta'){
    if (!_nubeEnUso('armador')) nubeSoltar('armador');
    return _nubeResponder(t, 'Le pedí al motor la receta de «' + m[1] + '» y la receta no pasó la validación (' + (r.mal || []).slice(0, 3).join('; ') + '). No te armo algo a medias: probá pedirlo de otra forma.');
  }
  try {
    nubeDesarmar();
    const a = await nubeTraer('armador');
    h = await a.inst.armarReceta(r.receta, _nubeApiArmado());
    _nubeMontar(h);
    ATOMOS_NUBE.ultimaAuto = { pedido: _nubeNorm(t), texto: t, receta: r.receta };
    resp = '⭐ No tenía una receta para «' + m[1] + '»: la armé recién, sola, con ' + (h.atomos.length - 1) + ' átomos del catálogo (' + h.atomos.filter(function(x){ return x !== 'armador'; }).join(', ') + '), validados pieza por pieza contra sus fichas. La tenés acá abajo. «guardala» la deja lista para la próxima; «💾 a mi compu» te la baja.';
  } catch(e){ h = null; if (!_nubeEnUso('armador')) nubeSoltar('armador'); try { regError('nube:auto-armar', e); } catch(_){ } resp = 'Quise armarte «' + m[1] + '» y no pude (' + ((e && e.message) || e) + '). No te muestro algo a medias.'; }
  return _nubeResponder(t, resp, h && h.nodo);
}
setTimeout(nubeCatalogo, 1200);
/* ══════════ FIN v40-nube ══════════ */
