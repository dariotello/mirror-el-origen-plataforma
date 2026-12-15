/* TEST v50 (15/12/2026) — LA PLATAFORMA VUELA, en Node puro. Darío (14/12): «NECESITO QUE PASEMOS A LA V50, QUE VUELE LITERALMENTE ES
   HORA QUE SE TOME EN SERIO, YA NO ES UN JUGUETE ES UNA APP DE BANGUARDIA, SE ENTENDIÓ!».
   Mira los átomos nuevos con sus fichas (cronometro, contador, documento, convertir, estadistica, exportar, autoensamble, lista 1.1),
   que tan(90) se diga como indefinida, que el validador del armador frene recetas tramposas del motor, que el autoensamble lea bien
   las mañas del motor, y que 💾 arme un HTML autocontenido. Sobre la nube 12-07.1 da ROJO (esos átomos no existen). */
const fs = require('fs'), path = require('path');
const BASE = path.join(__dirname, '..');
const H = fs.readFileSync(path.join(BASE, 'PLATAFORMA', 'index.html'), 'utf8');
let ok = 0, bad = 0;
function t(l, c, e){ if (c) ok++; else { bad++; console.log('  ❌ ' + l + (e !== undefined ? '  → ' + String(typeof e === 'string' ? e : JSON.stringify(e)).slice(0, 260) : '')); } }
const fin = () => { console.log('\n' + (bad === 0 ? '✅ TODO VERDE — ' + ok + ' pruebas pasan (v50: 💾 · ⭐ autoensamble · 🧠 lo que faltó)' : '❌ ' + bad + ' fallos de ' + (ok + bad))); process.exit(bad ? 1 : 0); };
const REPO = [process.env.REPO_RAIZ, path.join(BASE, '..'), path.join(BASE, 'PLATAFORMA', 'PARA_DEPLOYAR_PLATAFORMA', 'PARA_EL_REPO')].filter(Boolean).find(r => fs.existsSync(path.join(r, 'atomos', 'catalogo.json')));
t('la nube (atomos/catalogo.json) existe', !!REPO); if (!REPO) fin();
const N = path.join(REPO, 'atomos'), cat = JSON.parse(fs.readFileSync(path.join(N, 'catalogo.json'), 'utf8'));
const fi = id => cat.atomos.find(a => a.id === id), fab = id => { try { return require(path.join(N, id + '.js'))(); } catch(e){ return null; } };
console.log('\n━━━ A · el núcleo: el cargador sabe 💾, autoensamble y registro ━━━');
t('el index trae nubeExportar, nubeAutoensamble y el registro de lo que faltó', /async function nubeExportar\(/.test(H) && /async function nubeAutoensamble\(/.test(H) && /function nubeFaltoPropuesta\(/.test(H));
t('  el autoensamble va DESPUÉS de las manos y antes de los hechos', H.indexOf('await nubeAutoensamble(text)') > H.indexOf('const _actuo = actuaInterceptar(text);') && H.indexOf('await nubeAutoensamble(text)') < H.indexOf('let _hechos = (mode'));
t('  y el index no trae el código de los átomos (siguen en la nube)', H.indexOf('function _mmss(') < 0 && H.indexOf('function convertir(') < 0 && H.indexOf('Sos el ARMADOR') < 0);
console.log('\n━━━ B · los átomos nuevos, con ficha ━━━');
for (const [id, clase] of [['cronometro', 'pantalla'], ['contador', 'pantalla'], ['documento', 'pantalla'], ['convertir', 'lógica'], ['estadistica', 'lógica'], ['exportar', 'lógica'], ['autoensamble', 'lógica']]){
  const f = fi(id); t('«' + id + '» está en el catálogo como ' + clase, f && f.clase === clase && f.description, f);
}
t('«lista» 1.1: evento cambia y método valor', fi('lista') && fi('lista').version === '1.1' && fi('lista').eventos.indexOf('cambia') >= 0 && fi('lista').metodos.indexOf('valor') >= 0);
t('los átomos de pantalla declaran sus props', ['campo', 'boton', 'texto', 'lista', 'teclado', 'interruptor', 'cronometro', 'contador', 'documento'].every(id => fi(id) && fi(id).props));
t('armador, exportar, autoensamble, agenda y trámites NO van dentro de una receta (en_recetas: false)', ['armador', 'exportar', 'autoensamble', 'dato_agenda', 'plantillas_tramite'].every(id => fi(id) && fi(id).en_recetas === false));
console.log('\n━━━ C · de arrastre: un indefinido se dice como tal ━━━');
const calc = fab('calcular');
let v = calc.ejecutar('tan(90)'); t('tan(90) → «⚠ tan(90°) no está definida: la tangente crece sin límite cerca de 90°.»', v === '⚠ tan(90°) no está definida: la tangente crece sin límite cerca de 90°.', v);
t('  sin «No entiendo» ni «Probá así»', !/No entiendo|Probá así/.test(v));
t('  control: alert(1) → «No entiendo esa cuenta»', /^No entiendo esa cuenta/.test(calc.ejecutar('alert(1)')));
t('  control: sen(30) = 0,5 · tan(45) = 1', calc.ejecutar('sen(30)') === '= 0,5' && calc.ejecutar('tan(45)') === '= 1');
console.log('\n━━━ D · convertir y estadística: las cuentas las hace el código ━━━');
const cv = fab('convertir');
[['5 km a mi', '5 km = 3,106856 mi'], ['30 °C a °F', '30 °C = 86 °F'], ['212 °F a °C', '212 °F = 100 °C'], ['1,5 kg en lb', '1,5 kg = 3,306934 lb'], ['100 km/h a m/s', '100 km/h = 27,777778 m/s'], ['3 h a min', '3 h = 180 min'], ['2 litros a ml', '2 litros = 2000 ml']]
  .forEach(([q, e]) => { const r = cv.ejecutar(q); t('«' + q + '» → ' + e, r === e, r); });
[['2 kg a km', /mide masa .* mide longitud/], ['5 parsecs a m', /no conozco la unidad «parsecs»/], ['-300 °C a K', /cero absoluto/], ['hola', /escribilo así/]].forEach(([q, re]) => { const r = cv.ejecutar(q); t('control: «' + q + '» → no adivina', re.test(r) && !/= \d/.test(r), r); });
const es = fab('estadistica');
t('notas «Ana 8 / Juan 6,5 / Luz 9» → promedio 7,83', /3 ítems · promedio 7,83 · mín 6,5 · máx 9 · suma 23,5/.test(es.ejecutar('Ana 8\nJuan 6,5\nLuz 9')));
t('asistencia «☑ Ana / ☐ Juan / ☑ Luz» → 2 de 3', /✔ 2 de 3 marcados \(faltan 1\)/.test(es.ejecutar('☑ Ana\n☐ Juan\n☑ Luz')));
t('vacía → lo dice', /no hay nada/.test(es.ejecutar('')));
console.log('\n━━━ E · el validador frena lo que el motor no debe ━━━');
const ar = fab('armador'), ok1 = { id: 'x', nombre: 'X', atomos: ['superficie', 'campo', 'texto', 'convertir'], pantalla: [{ id: 'a', atomo: 'campo', props: { placeholder: 'p' } }, { id: 'b', atomo: 'texto' }], enlaces: [{ cuando: 'a.enter', tomar: 'a', pasar_por: 'convertir', entregar_a: 'b' }] };
const cl = o => JSON.parse(JSON.stringify(o));
t('una receta sana pasa', ar.validar(ok1, cat).length === 0, ar.validar(ok1, cat));
const malas = [
  ['un átomo inventado', r => { r.atomos.push('lienzo'); }],
  ['una prop que la ficha no declara (onclick)', r => { r.pantalla[0].props.onclick = 'fetch(1)'; }],
  ['una prop que no es dato plano (texto enorme)', r => { r.pantalla[0].props.placeholder = 'x'.repeat(500); }],
  ['el armador como átomo lógico', r => { r.atomos.push('armador'); r.enlaces[0].pasar_por = 'armador'; }],
  ['el exportador dentro de la receta', r => { r.atomos.push('exportar'); }],
  ['superficie en la pantalla', r => { r.pantalla.push({ id: 's', atomo: 'superficie' }); }],
  ['un evento que no existe', r => { r.enlaces[0].cuando = 'a.toca'; }],
  ['un método que no existe', r => { r.enlaces[0].metodo = 'borrarTodo'; }],
  ['pasa los topes', r => { for (let i = 0; i < 20; i++) r.pantalla.push({ id: 'p' + i, atomo: 'texto' }); }],
  ['enlaces que no son lista', r => { r.enlaces = 'a.enter'; }]];
for (const [n, f] of malas){ const r = cl(ok1); f(r); const m = ar.validar(r, cat); t('control: ' + n + ' → rechazada', m.length > 0, m); }
console.log('\n━━━ F · el autoensamble lee al motor (y sus mañas) ━━━');
const au = fab('autoensamble');
const pr = au.prompt(cat, 'armame un cronómetro');
t('el prompt lleva el catálogo usable (con props) y NO el armador ni el exportador', /- cronometro \[pantalla\]/.test(pr.system) && /props: regresiva_seg/.test(pr.system) && !/- armador \[/.test(pr.system) && !/- exportar \[/.test(pr.system) && !/- dato_agenda \[/.test(pr.system));
t('  y pide de frente «falta» y «no_es_herramienta»', /"falta"/.test(pr.system) && /no_es_herramienta/.test(pr.system));
t('lee una receta con ```json y texto alrededor', au.leer('Dale:\n```json\n' + JSON.stringify(ok1) + '\n```').tipo === 'receta');
t('lee «falta» y normaliza el nombre del átomo', JSON.stringify(au.leer('{"falta":[{"atomo":"Ubicación GPS","para":"x"}]}').faltan) === JSON.stringify([{ atomo: 'ubicacion_gps', para: 'x' }]));
t('lee «no_es_herramienta»', au.leer('{"no_es_herramienta":true}').tipo === 'no_es');
t('control: texto sin JSON → ilegible (no se arma nada)', au.leer('Claro, te armo un GPS buenísimo').tipo === 'ilegible' && au.leer('{roto').tipo === 'ilegible');
const nr = au.normalizar({ nombre: '⏱ Crono', atomos: ['cronometro'], pantalla: [{ id: 's', atomo: 'superficie' }, { id: 'c', atomo: 'cronometro' }] }, cat, 'armame un crono');
t('normaliza: suma superficie, saca superficie de la pantalla, id «auto_…»', nr.atomos.indexOf('superficie') >= 0 && nr.pantalla.length === 1 && /^auto_/.test(nr.id) && ar.validar(nr, cat).length === 0, nr);
(async () => {
  const api = q => ({ catalogo: cat, validar: ar.validar, preguntar: async () => q });
  let r = await au.resolver('armame un conversor', api(JSON.stringify(ok1)));
  t('resolver: receta del motor válida → «receta»', r.tipo === 'receta' && r.receta.id === 'auto_x', r);
  r = await au.resolver('armame un plano', api(JSON.stringify({ nombre: 'P', atomos: ['superficie', 'lienzo'], pantalla: [{ id: 'p', atomo: 'lienzo' }] })));
  t('resolver: átomo inventado → «falta» con su nombre', r.tipo === 'falta' && r.faltan[0].atomo === 'lienzo', r);
  r = await au.resolver('armame algo', api(JSON.stringify(Object.assign(cl(ok1), { enlaces: [{ cuando: 'a.enter', pasar_por: 'armador', entregar_a: 'b' }] }))));
  t('resolver: receta tramposa → «invalida» (no se arma)', r.tipo === 'invalida' && r.mal.length > 0, r);
  console.log('\n━━━ G · 💾 exportar arma un HTML autocontenido ━━━');
  const ex = fab('exportar'), cod = {}; for (const id of ok1.atomos.concat(['armador'])) cod[id] = fs.readFileSync(path.join(N, id + '.js'), 'utf8');
  const html = ex.html({ receta: ok1, codigos: cod, fichas: cat.atomos, app: 'MANIFIESTOS', build: 'x' });
  t('un solo archivo: sin <script src>, con CSP sin red y con la receta adentro', !/<script[^>]+src=/i.test(html) && /default-src 'none'/.test(html) && html.indexOf('"pasar_por":"convertir"') >= 0);
  t('  el código de los átomos va entero (los mismos archivos de la nube)', ok1.atomos.every(id => html.indexOf(cod[id].trim().slice(0, 80)) >= 0));
  t('  un «</script>» dentro de una receta no rompe el archivo', ex.html({ receta: Object.assign(cl(ok1), { nombre: '</script><script>alert(1)</script>' }), codigos: cod, fichas: cat.atomos }).indexOf('</script><script>alert(1)') < 0);
  t('  el nombre del archivo es limpio', ex.nombreArchivo('🧮 Calculadora científica') === 'calculadora-cientifica.html');
  t('  control: sin el código de un átomo → lo dice, no baja algo a medias', (() => { try { ex.html({ receta: ok1, codigos: {} }); return false; } catch(e){ return /no tengo el código/.test(e.message); } })());
  fin();
})();
