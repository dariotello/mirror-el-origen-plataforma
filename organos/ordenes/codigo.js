/* ══════════ v40-ordenes (01/12/2026) — VARIAS ÓRDENES EN UN MENSAJE: cada una por su camino ══════════
   Hallazgo EN VIVO de Darío (23/11, 19:55, Edge), en UN mensaje: «Me pasás el mail de Laura? armame una calculadora, armame una
   lista de tareas, DORMÍ PIEZA AGENDA,¿qué piezas tenés?». La app contestó solo las piezas; el resto lo contestó el MODELO, que
   inventó («No tengo el mail de Laura», «Ya tengo lista la tarjeta de la calculadora»). Arreglo de MOTOR, no de frase:
   1) el mensaje se corta en órdenes (en ¿ ? ! ; , — la coma entre números no corta: «2,3 + 3,4»);
   2) cada orden se clasifica: herramienta de la nube · manos (con su átomo traído de la nube) · dato de la app · o charla;
   3) las de la app se ejecutan EN ORDEN, cada una con su respuesta; dos herramientas pedidas juntas quedan las dos armadas;
   4) solo la charla va al modelo, sin las órdenes que ya hizo la app;
   5) guardia de salida (siempre, en el espejo): el modelo no puede decir que armó una herramienta ni negar un dato de un
      contacto que está en la agenda. Esas frases se descartan.
   Si el mensaje ENTERO ya es una orden de la app («mandale a Juan, que no llego»), no se corta: sigue el camino de siempre. */
const ORDENES = { enCurso: false, callarUno: null, guardia: null, ultimo: null };
const ORDENES_VERBOS = '(?:(?:arm[aá]|abr[ií]|tra[eé]|dorm[ií]|despert[aá]|cerr[aá]|desarm[aá]|pas[aá]|dec[ií]|cont[aá]|explic[aá]|hac[eé]|escrib[ií]|busc[aá]|mostr[aá]|redact[aá])(?:me|la|lo|nos|le)?|dame|qu[eé]|cu[aá]l(?:es)?|c[oó]mo|d[oó]nde|cu[aá]ndo|cu[aá]nto)';
const ORDENES_CORTE_RE = new RegExp('(?<=[?!])\\s*|\\s*(?=¿)|;\\s*|,(?!\\d)\\s*|\\n+|(?<=[a-záéíóúñ)])\\.\\s+|\\s+y\\s+(?=' + ORDENES_VERBOS + '(?![a-záéíóúñ]))', 'i');
function ordenesCortar(text){
  return String(text || '').split(ORDENES_CORTE_RE).map(function(p){ return String(p || '').replace(/^[\s,;.]+|[\s,;]+$/g, ''); })
    .filter(function(p){ return /[a-záéíóúñ]{2}/i.test(p); });
}
// ¿la app la resuelve sola? Devuelve { tipo, ... } sin ejecutar nada (las reglas de las manos se prueban con su átomo ya traído)
function _ordReceta(t, cat){ if (!t || t.length > 90) return null; return (cat && (cat.recetas || []).find(function(x){ try { return new RegExp(x.pide, 'i').test(t); } catch(e){ return false; } })) || null; }
function _ordManos(t){
  if (typeof ACTUA_CMDS === 'undefined' || (typeof CONFIG !== 'undefined' && CONFIG.cap && CONFIG.cap.actua === false)) return false;
  const lim = /^(mand|escrib|compart|plantill|tr[aá]mit|justific|redact|necesito|quiero|arm[aá]me|hac[eé]me)/i.test(t) ? 220 : (typeof ACTUA_MAX !== 'undefined' ? ACTUA_MAX : 64);
  if (t.length > lim) return false;
  const c = ACTUA_CMDS.find(function(c){ try { return !c.hueco && c.re && !!c.re.exec(t); } catch(e){ return false; } });
  return c ? ((c.atomo || c.nucleo === 'piezas') ? 'nube' : 'manos') : false;   // «nube»: un átomo traído de la nube o una orden sobre las piezas
}
function _ordHechos(t){ try { const h = hechosDeLaApp(t); return (h.length && _restoTrivial(textoSinHechos(t))) ? h : null; } catch(e){ return null; } }
async function ordenesClase(t, cat){
  if (_ordReceta(t, cat) || (typeof NUBE_CERRAR_RE !== 'undefined' && NUBE_CERRAR_RE.test(t))) return { texto: t, tipo: 'herramienta' };
  let manos = false;
  try { await nubePrepararManos(t); manos = _ordManos(t); } finally { try { nubeSoltarManos(); } catch(e){} }
  if (manos) return { texto: t, tipo: 'manos', nube: manos === 'nube' };
  const h = _ordHechos(t); if (h) return { texto: t, tipo: 'hecho', hechos: h };
  return { texto: t, tipo: 'modelo' };
}
/* Devuelve: false (no es un mensaje de varias órdenes: sigue el camino de siempre) · true (todo lo hizo la app) ·
   o el texto que queda para el modelo (la charla, sin las órdenes que ya se hicieron). */
async function ordenesResolver(text){
  ORDENES.callarUno = null; ORDENES.guardia = null;
  if (typeof mode !== 'undefined' && mode !== 'mirror') return false;
  const t = String(text || '').trim();
  if (t.length < 12 || t.length > 420) return false;
  const partes = ordenesCortar(t);
  if (partes.length < 2 || partes.length > 8) return false;
  const cat = await nubeCatalogo();
  // el mensaje entero ya es UNA orden de la app → no se corta («mandale a Juan, que no llego», «dormí la pieza de agenda, ¿me pasás…?» lo
  // maneja su propia regla). Ojo: lo que solo es un DATO de la app ya lo resuelve el camino de los hechos.
  if (_ordReceta(t, cat)) return false;
  { let entero = false; try { await nubePrepararManos(t); entero = _ordManos(t) && !(typeof PIEZA_Y_MAS_RE !== 'undefined' && PIEZA_Y_MAS_RE.test(t)); } finally { try { nubeSoltarManos(); } catch(e){} } if (entero) return false; }
  const clases = [];
  for (const p of partes) clases.push(await ordenesClase(p, cat));
  // solo toma el mensaje si hay al menos una ORDEN que el modelo no puede cumplir (armar, traer un dato de la agenda, dormir…)
  // Las acciones comunes de las manos en varios pasos («avisale a Juan… y anotame…») ya las resuelve el AGENTE, y los datos de la app
  // juntos («¿dónde guardo lo mío?, ¿cuál es tu respaldo?») los contesta el camino de los hechos en una sola respuesta: eso no se toca.
  if (!clases.some(function(c){ return c.tipo === 'herramienta' || (c.tipo === 'manos' && c.nube); })) return false;
  ORDENES.ultimo = { cuando: Date.now(), partes: clases.map(function(c){ return { tipo: c.tipo, texto: c.texto }; }) };
  addMsg('user', t);
  ORDENES.enCurso = true;
  let armadas = 0;
  try {
    for (const c of clases){
      try {
        if (c.tipo === 'herramienta'){ if (await nubeHerramienta(c.texto, { sumar: true })) armadas++; }
        else if (c.tipo === 'manos'){
          let hizo = false;
          try { await nubePrepararManos(c.texto); hizo = actuaInterceptar(c.texto); } finally { try { nubeSoltarManos(); } catch(e){} }
          if (!hizo) addMsg('mirror', 'Esta parte («' + c.texto + '») no la pude hacer ahora. No te invento que la hice.');
        }
        else if (c.tipo === 'hecho') responderHechosFijo(c.texto, c.hechos);
      } catch(e){ try { regError('ordenes:' + c.tipo, e); } catch(_){} addMsg('mirror', 'Esta parte («' + c.texto + '») me falló acá adentro: quedó en mi diagnóstico. No te invento que la hice.'); }
    }
  } finally { ORDENES.enCurso = false; }
  const charla = clases.filter(function(c){ return c.tipo === 'modelo'; }).map(function(c){ return c.texto; });
  try { setButtonsBusy(false); } catch(e){}
  if (!charla.length) return true;
  const resto = charla.join('. ');
  ORDENES.callarUno = resto;                 // el mensaje del usuario ya está en pantalla entero: no se repite
  // y el modelo no puede adjudicarse lo que hizo la app, ni volver a hablar de los datos que ya dio la app (piezas, versión…)
  const hechos = []; clases.forEach(function(c){ if (c.tipo === 'modelo') return; try { hechosDeLaApp(c.texto).forEach(function(x){ if (hechos.indexOf(x) < 0) hechos.push(x); }); } catch(e){} });
  ORDENES.guardia = { armadas: armadas, hechos: hechos };
  return resto;
}
// addMsg pregunta acá si tiene que callar la burbuja del usuario (ya se mostró el mensaje entero una vez)
function ordenesCallarUsuario(text){
  if (ORDENES.enCurso) return true;
  if (ORDENES.callarUno !== null && String(text) === ORDENES.callarUno){ ORDENES.callarUno = null; return true; }
  return false;
}
/* La guardia de salida. Siempre activa en el espejo: las herramientas las arma la app, y un dato que está en la agenda no se niega.
   Se descarta la FRASE, no la respuesta: «Ya tengo lista la tarjeta de la calculadora (solo la tenés que abrir)» se va;
   «Una calculadora científica tiene seno y coseno» se queda (no se adjudica nada). */
const ORD_ARME_RE = /\b(?:te\s+)?(?:(?:ya\s+)?(?:te\s+)?(?:arm[eé]|abr[ií]|prepar[eé]|cre[eé]|gener[eé]|dej[eé]\s+(?:lista|listo|armad[ao]|abiert[ao]))|(?:ya\s+)?tengo\s+(?:list[ao]|armad[ao]|abiert[ao]|preparad[ao])|ya\s+(?:est[aá]|ten[eé]s|tienes)\s+(?:list[ao]|armad[ao]|abiert[ao])|aqu[ií]\s+(?:est[aá]|ten[eé]s|tienes)|ac[aá]\s+(?:est[aá]|ten[eé]s))(?![a-záéíóúñ])/i;
const ORD_HERRAMIENTA_RE = /\b(?:calculadora|lista\s+de\s+(?:tareas|pendientes|compras)|herramienta|tarjeta\s+de\s+la\s+(?:calculadora|lista))\b/i;
const ORD_NIEGA_RE = /\bno\s+(?:tengo|encuentro|cuento\s+con|s[eé]|figura|aparece|est[aá])(?![a-záéíóúñ])|\bno\s+lo\s+tengo\b|\bme\s+(?:lo|la)\s+pod[eé]s\s+pasar\b|\bpasame\s+(?:el|su)\b/i;
const ORD_DATO_RE = /\b(?:e-?mail|mail|correo|n[uú]mero|tel[eé]fono|celular|whats?app|direcci[oó]n|contacto)\b/i;
function _ordNombresAgenda(){ try { const ag = (typeof actuaAgenda === 'function') ? actuaAgenda() : {}; const out = []; Object.keys(ag).forEach(function(k){ const n = String((ag[k] && ag[k].nombre) || k).trim(); const p = n.split(/\s+/)[0]; if (p && p.length >= 3) out.push(p.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')); }); return out; } catch(e){ return []; } }
function ordenesSinInventos(reply){
  try {
    if (typeof reply !== 'string' || (typeof mode !== 'undefined' && mode !== 'mirror')) return reply;
    const nombres = _ordNombresAgenda();
    let saco = 0;
    const lineas = reply.split('\n').map(function(l){
      const o = l.split(/(?<=[.!?])\s+/).filter(function(x){
        if (ORD_ARME_RE.test(x) && ORD_HERRAMIENTA_RE.test(x)){ saco++; return false; }
        if (ORD_NIEGA_RE.test(x) && ORD_DATO_RE.test(x)){ const n = x.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); if (nombres.some(function(w){ return new RegExp('\\b' + w + '\\b').test(n); })){ saco++; return false; } }
        if (ORDENES.guardia && /\bqu[eé]\s+(?:cosas|tareas)\s+quer[eé]s\s+que\s+(?:apunte|anote|agregue)\b/i.test(x)){ saco++; return false; }
        return true;
      });
      return o.join(' ');
    });
    let r = lineas.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    if (ORDENES.guardia && ORDENES.guardia.hechos && ORDENES.guardia.hechos.length && typeof sacarTemasDeHechos === 'function'){ const r2 = sacarTemasDeHechos(r, ORDENES.guardia.hechos); if (r2 !== r){ saco++; r = r2; } }
    if (saco && !r) r = ORDENES.guardia ? '' : 'Eso lo hace la app, no yo: pedímelo directo (por ejemplo «armame una calculadora» o «¿me pasás el mail de …?») y te lo traigo de la nube.';
    return r;
  } catch(e){ return reply; }
}
/* ══════════ FIN v40-ordenes ══════════ */
