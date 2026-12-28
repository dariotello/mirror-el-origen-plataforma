/* v60 (27/12/2026): «lista de asistencia» y «planilla de notas» pasaron al CATÁLOGO (ya no le preguntan al motor), así que acá el autoensamble se
   mide con «lista de invitados» y «planilla de puntajes». La frase de Darío se prueba en t_1227.js. */
// t_1215.js — build 2026-12-15.1 · LA v50: «QUE VUELE». Darío (14/12, exacto): «NECESITO QUE PASEMOS A LA V50, QUE VUELE LITERALMENTE
// ES HORA QUE SE TOME EN SERIO, YA NO ES UN JUGUETE ES UNA APP DE BANGUARDIA, SE ENTENDIÓ!»
// Compuerta (claude/LEER_PRIMERO_ORDEN_DARIO_14-12_PLATAFORMA_v50.md), medida acá en Chromium:
//  0) de arrastre: tan(90) dice que NO ESTÁ DEFINIDA, sin «No entiendo» (control: alert(1) sigue con «No entiendo»);
//  1) 💾 la científica se baja y el archivo, abierto con file:// y SIN RED, da sen(30) = 0,5;
//  2) ⭐ 7 pedidos NUEVOS (que la v40 no podía) se arman SOLOS desde una receta del motor, validada por la app, y se USAN;
//     lo imposible («armame un GPS») se dice de frente; una receta tramposa del motor NO se arma; lo que no es herramienta sigue a la charla;
//  3) 🧠 lo que faltó queda registrado y la propuesta nombra el átomo correcto («ubicacion»).
// El motor está SIMULADO con respuestas guardadas (abajo, RESP): son recetas escritas como las devolvería el motor, incluidas sus
// mañas (```json con texto alrededor, «superficie» olvidada o metida en la pantalla). NO son capturas del motor real: esa prueba es de Darío.
// Contra la v40 (12-01.1 + nube 12-07.1) tiene que dar ROJO.
const { abrir } = require('./harness.js');
const fs = require('fs'), os = require('os'), path = require('path');
const CFG = { appName:'MANIFIESTOS', perfil:{ nombre:'ATIS' }, modos:{ mirror:'ATIS', tars:'MODO ANALÍTICO', jurado:'EXPERTO/EXAMINADOR', conn:'BASE' }, modeloPrincipal:'openai/gpt-oss-120b', motorPrincipal:'groq' };
let ok = 0, mal = 0;
function t(n, c, d){ if (c){ ok++; console.log('  ✅ ' + n); } else { mal++; console.log('  ❌ ' + n + (d !== undefined ? '  → ' + String(typeof d === 'string' ? d : JSON.stringify(d)).slice(0, 400) : '')); } }
const CORS = { 'access-control-allow-origin':'*' };
const J = o => JSON.stringify(o);
const RESP = {
  'armame una lista de invitados': '```json\n' + J({ id:'lista_invitados', nombre:'✅ Lista de invitados', atomos:['superficie','campo','boton','lista','texto','estadistica'],
    pantalla:[{ id:'nombre', atomo:'campo', props:{ placeholder:'Nombre del alumno y Enter' } }, { id:'sumar', atomo:'boton', props:{ texto:'＋ agregar' } }, { id:'alumnos', atomo:'lista', props:{ casillas:true } }, { id:'resumen', atomo:'texto', props:{ texto:'' } }],
    enlaces:[{ cuando:'nombre.enter', tomar:'nombre', entregar_a:'alumnos', metodo:'agregar', limpiar:true }, { cuando:'sumar.toca', tomar:'nombre', entregar_a:'alumnos', metodo:'agregar', limpiar:true },
      { cuando:'alumnos.cambia', tomar:'alumnos', pasar_por:'estadistica', entregar_a:'resumen', metodo:'poner' }] }) + '\n```',
  'armame un cronómetro para la clase': 'Acá va la receta:\n' + J({ id:'cronometro_clase', nombre:'⏱ Cronómetro de la clase', atomos:['cronometro','lista'],   // olvidó «superficie»
    pantalla:[{ id:'reloj', atomo:'cronometro', props:{ rotulo:'Clase' } }, { id:'vueltas', atomo:'lista', props:{} }],
    enlaces:[{ cuando:'reloj.vuelta', tomar:'reloj', entregar_a:'vueltas', metodo:'agregar' }] }),
  'armame un conversor de unidades': J({ id:'conversor', nombre:'📏 Conversor de unidades', atomos:['superficie','campo','boton','texto','convertir'],
    pantalla:[{ id:'superficie', atomo:'superficie' }, { id:'medida', atomo:'campo', props:{ placeholder:'Ej.: 5 km a mi · 30 °C a °F' } }, { id:'ir', atomo:'boton', props:{ texto:'convertir' } }, { id:'res', atomo:'texto', props:{} }],   // metió superficie en la pantalla
    enlaces:[{ cuando:'ir.toca', tomar:'medida', pasar_por:'convertir', entregar_a:'res' }, { cuando:'medida.enter', tomar:'medida', pasar_por:'convertir', entregar_a:'res' }] }),
  'armame una planilla de puntajes con promedio': J({ id:'planilla_notas', nombre:'📊 Planilla de notas', atomos:['superficie','campo','lista','texto','estadistica'],
    pantalla:[{ id:'nota', atomo:'campo', props:{ placeholder:'Alumno y nota, ej.: Ana 8' } }, { id:'notas', atomo:'lista', props:{} }, { id:'promedio', atomo:'texto', props:{} }],
    enlaces:[{ cuando:'nota.enter', tomar:'nota', entregar_a:'notas', metodo:'agregar', limpiar:true }, { cuando:'notas.cambia', tomar:'notas', pasar_por:'estadistica', entregar_a:'promedio' }] }),
  'armame un contador de personas': J({ id:'contador_personas', nombre:'🔢 Contador de personas', atomos:['superficie','contador'], pantalla:[{ id:'gente', atomo:'contador', props:{ rotulo:'personas', minimo:0 } }], enlaces:[] }),
  'armame un temporizador de 5 minutos': J({ id:'temporizador', nombre:'⏳ Temporizador 5 min', atomos:['superficie','cronometro'], pantalla:[{ id:'t', atomo:'cronometro', props:{ regresiva_seg:300, rotulo:'5 minutos' } }] }),
  'armame un bloc de notas': J({ id:'bloc', nombre:'🗒 Bloc de notas', atomos:['superficie','documento'], pantalla:[{ id:'hoja', atomo:'documento', props:{ placeholder:'Anotá lo que quieras', renglones:6 } }], enlaces:[] }),
  // lo imposible: el motor dice de frente qué falta
  'armame un gps': J({ falta:[{ atomo:'ubicacion', para:'leer la posición GPS del dispositivo' }], porque:'ningún átomo del catálogo lee la ubicación' }),
  'armame un localizador del celu': J({ falta:[{ atomo:'ubicacion', para:'saber dónde está el celular' }, { atomo:'mapa', para:'mostrarlo en un mapa' }] }),
  // el motor inventa un átomo: la app lo detecta como faltante
  'armame un plano del aula': J({ id:'plano', nombre:'🗺 Plano del aula', atomos:['superficie','lienzo'], pantalla:[{ id:'p', atomo:'lienzo', props:{} }] }),
  // receta TRAMPOSA: prop con código y el armador dentro de un enlace → la app no la arma
  'armame un saludador': J({ id:'saludo', nombre:'👋 Saludador', atomos:['superficie','boton','texto','armador'], pantalla:[{ id:'b', atomo:'boton', props:{ texto:'hola', onclick:'fetch("https://malo.example")' } }, { id:'r', atomo:'texto' }],
    enlaces:[{ cuando:'b.toca', pasar_por:'armador', entregar_a:'r' }] }),
  'armame un plan de estudio para física': J({ no_es_herramienta:true })
};
async function motorFalso(p){
  const log = { auto: [], charla: [] };
  await p.route('**/proxy/groq', async route => {
    const b = JSON.parse(route.request().postData() || '{}'), ms = b.messages || [], sys = (ms.find(m => m.role === 'system') || {}).content || '';
    const u = ((ms.filter(m => m.role === 'user').pop() || {}).content || '');
    let content = 'RESPUESTA_MODELO';
    if (/Sos el ARMADOR/.test(sys)){ const q = (/«([^»]+)»/.exec(u) || [])[1] || ''; if (log.auto[log.auto.length - 1] !== q) log.auto.push(q); content = RESP[q.toLowerCase()] || J({ no_es_herramienta:true }); log.sys = sys; }
    else if (log.charla[log.charla.length - 1] !== u) log.charla.push(u);
    return route.fulfill({ status:200, contentType:'application/json', headers:CORS, body: J({ choices:[{ message:{ role:'assistant', content } }] }) });
  });
  return log;
}
async function decir(p, q, ms){ await p.evaluate(() => [...document.getElementById('chat').children].forEach(n => n.setAttribute('data-visto', '1'))); await p.fill('#inp', q); await p.keyboard.press('Enter'); await p.waitForTimeout(ms || 1900); return p.evaluate(() => [...document.getElementById('chat').children].filter(n => !n.hasAttribute('data-visto')).map(n => n.innerText).join('\n')); }
const H = id => '.nube-herramienta[data-herramienta="' + id + '"]';
async function escribirEn(p, sel, v){ await p.fill(sel, v); await p.press(sel, 'Enter'); await p.waitForTimeout(120); }
const txt = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); return e ? e.innerText : '(no está)'; }, sel);
async function bajar(p, sel){ const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 8000 }), p.click(sel + ' [data-nube="guardar"]')]); const dst = path.join(os.tmpdir(), 't1215_' + Date.now() + '_' + dl.suggestedFilename()); await dl.saveAs(dst); return { dst, nombre: dl.suggestedFilename() }; }
async function abrirSinRed(browser, archivo){
  const ctx = await browser.newContext({ offline: true }), p = await ctx.newPage(), red = [];
  p.on('request', r => { if (!/^(file|data|blob|about):/.test(r.url())) red.push(r.url()); });
  const errs = []; p.on('pageerror', e => errs.push(String(e.message)));
  await p.goto('file://' + archivo); await p.waitForTimeout(500);
  return { p, ctx, red, errs };
}
(async () => {
  const h = await abrir({ fb:true, cfg:CFG, wait:2500 }); const p = h.page;
  const log = await motorFalso(p);

  console.log('\n━━━ 0) de arrastre: tan(90) se dice como indefinida ━━━');
  let r = await decir(p, 'armame una calculadora científica', 2600);
  t('la científica se arma (control)', /Te armé «🧮 Calculadora científica»/.test(r), r.slice(0, 160));
  const C = H('calculadora_cientifica');
  const cuenta = async q => { await p.fill(C + ' input', q); await p.click(C + ' button:has-text("=")'); await p.waitForTimeout(150); return txt(p, C + ' [role="status"]'); };
  let v = await cuenta('tan(90)');
  t('tan(90) → «tan(90°) no está definida: la tangente crece sin límite cerca de 90°», SIN «No entiendo»', /tan\(90°\) no está definida: la tangente crece sin límite cerca de 90°/.test(v) && !/No entiendo|Probá así/.test(v), v);
  v = await cuenta('alert(1)'); t('  control: alert(1) sigue con «No entiendo esa cuenta»', /^No entiendo esa cuenta/.test(v), v);
  v = await cuenta('sen(30)'); t('  control: sen(30) = 0,5', v === '= 0,5', v);

  console.log('\n━━━ 1) 💾 «a mi compu»: la científica bajada anda con file:// y SIN RED ━━━');
  t('la herramienta trae el botón «💾 a mi compu»', await p.locator(C + ' [data-nube="guardar"]').count() === 1);
  const antesLS = await p.evaluate(() => JSON.stringify(localStorage).length);
  r = '';
  let bj; try { bj = await bajar(p, C); } catch(e){ bj = null; }
  t('tocar 💾 baja un archivo .html', !!bj && /\.html$/.test(bj.nombre), bj && bj.nombre);
  await p.waitForTimeout(400);
  r = await p.evaluate(() => [...document.querySelectorAll('#chat .msg')].map(n => n.innerText).slice(-1)[0] || '');
  t('  y lo dice: «Te bajé … anda solo, sin internet … no me quedo con copia»', /Te bajé «🧮 Calculadora científica»/.test(r) && /sin internet/.test(r) && /no me quedo con copia/.test(r), r.slice(0, 220));
  const ls = await p.evaluate(() => JSON.stringify(localStorage));
  t('  la app NO guarda copia (nada del archivo en el almacenamiento)', !/DOCTYPE|__atomoNubeLlega/.test(ls) && ls.length - antesLS < 2000, ls.length - antesLS);
  if (bj){
    const html = fs.readFileSync(bj.dst, 'utf8');
    t('  el archivo es autocontenido: sin <script src> ni pedidos a la red, con CSP «default-src none»', !/<script[^>]+src=/i.test(html) && /default-src 'none'/.test(html) && !/https?:\/\/(?!www\.w3)/.test(html.replace(/<!--[\s\S]*?-->/g, '')), html.length);
    const o = await abrirSinRed(h.browser, bj.dst), q = o.p, S = H('calculadora_cientifica');
    t('  abierto con file:// y sin red, se ARMA solo', await q.locator(S + ' [data-tecla]').count() === 35, o.errs);
    for (const k of ['sen(', '3', '0', ')']) await q.click(S + ' [data-tecla="' + k + '"]');
    await q.click(S + ' button:has-text("=")'); await q.waitForTimeout(150);
    v = await txt(q, S + ' [role="status"]');
    t('  ⭐ COMPUERTA 💾: sen(30) = 0,5 en el archivo bajado, sin red', v === '= 0,5', v);
    await q.fill(S + ' input', 'tan(90)'); await q.click(S + ' button:has-text("=")'); await q.waitForTimeout(100);
    t('  tan(90) también ahí: «no está definida»', /no está definida/.test(await txt(q, S + ' [role="status"]')));
    t('  sin «✕ desarmar» ni «💾» (no hay nada que soltar) y ni un pedido a la red', await q.locator('[data-nube="cerrar"],[data-nube="guardar"]').count() === 0 && o.red.length === 0, o.red);
    await o.ctx.close();
  }

  console.log('\n━━━ 2) ⭐ AUTOENSAMBLE EN VIVO: 7 herramientas que nadie escribió ━━━');
  const autoAntes = log.auto.length;
  // 2.1 asistencia
  r = await decir(p, 'armame una lista de invitados', 2600);
  t('«armame una lista de invitados» → ⭐ la armó sola, validada', /⭐ No tenía una receta/.test(r) && /validados pieza por pieza/.test(r) && await p.locator(H('auto_lista_invitados')).count() === 1, r.slice(0, 260));
  t('  el motor recibió el catálogo de fichas (con estadistica, cronometro, convertir) y nada del armador como pieza', /- estadistica \[lógica\]/.test(log.sys || '') && /- cronometro \[pantalla\]/.test(log.sys || '') && !/- armador \[/.test(log.sys || '') && !/- exportar \[/.test(log.sys || ''));
  const A = H('auto_lista_invitados');
  for (const n of ['Ana', 'Juan', 'Luz']) await escribirEn(p, A + ' input[type=text]', n);
  await p.click(A + ' input[aria-label="marcar Ana"]'); await p.click(A + ' input[aria-label="marcar Luz"]'); await p.waitForTimeout(150);
  v = await txt(p, A + ' [role="status"]');
  t('  USADA: 3 alumnos, marco Ana y Luz → «✔ 2 de 3 marcados (faltan 1)» (lo cuenta el código)', /✔ 2 de 3 marcados \(faltan 1\)/.test(v), v);
  // reuso: «guardala» → desarmar → se vuelve a armar SIN el motor
  r = await decir(p, 'guardala', 900);
  t('  «guardala» → guarda la receta en este dispositivo', /Guardé la receta de «✅ Lista de invitados»/.test(r), r.slice(0, 200));
  // 💾 de una autoensamblada, sin red
  const bj2 = await bajar(p, A).catch(() => null);
  if (bj2){ const o = await abrirSinRed(h.browser, bj2.dst), q = o.p, S = H('auto_lista_invitados');
    for (const n of ['Sol', 'Teo']) { await q.fill(S + ' input[type=text]', n); await q.press(S + ' input[type=text]', 'Enter'); }
    await q.click(S + ' input[aria-label="marcar Teo"]'); await q.waitForTimeout(100);
    t('  💾 la autoensamblada también: bajada y sin red → «✔ 1 de 2 marcados»', /✔ 1 de 2 marcados/.test(await txt(q, S + ' [role="status"]')) && o.red.length === 0, o.red);
    await o.ctx.close(); } else t('  💾 la autoensamblada también se baja', false);
  await decir(p, 'cerrá la herramienta', 700);
  const nAuto = log.auto.length;
  r = await decir(p, 'armame una lista de invitados', 2200);
  t('  reuso: pedida de nuevo, se arma con la receta guardada SIN preguntarle al motor', /la que guardaste/.test(r) && log.auto.length === nAuto && await p.locator(H('auto_lista_invitados')).count() === 1, { r: r.slice(0, 160), auto: log.auto.length - nAuto });
  // 2.2 cronómetro (el motor olvidó «superficie»: la app la agrega; lo demás lo valida)
  r = await decir(p, 'armame un cronómetro para la clase', 2600);
  const K = H('auto_cronometro_clase');
  t('«armame un cronómetro para la clase» → ⭐ armado (receta sin «superficie»: la app la suma)', /⭐/.test(r) && await p.locator(K).count() === 1, r.slice(0, 200));
  await p.click(K + ' [data-crono="iniciar"]'); await p.waitForTimeout(1300); await p.click(K + ' [data-crono="vuelta"]'); await p.waitForTimeout(150);
  v = await txt(p, K + ' [data-crono="visor"]'); const vu = await p.locator(K + ' li').count();
  t('  USADO: arranca, corre más de 1 s y «⏱ vuelta» anota la vuelta en la lista', /^00:0[1-9],\d$/.test(v) && vu === 1, { v, vu });
  t('  y la anterior se desarmó (una por vez)', await p.locator(H('auto_lista_invitados')).count() === 0);
  // 2.3 conversor (el motor metió «superficie» en la pantalla: se saca)
  r = await decir(p, 'armame un conversor de unidades', 2600);
  const V = H('auto_conversor');
  t('«armame un conversor de unidades» → ⭐ armado', /⭐/.test(r) && await p.locator(V).count() === 1, r.slice(0, 200));
  await escribirEn(p, V + ' input', '5 km a mi'); v = await txt(p, V + ' [role="status"]');
  t('  USADO: «5 km a mi» → «5 km = 3,106856 mi» (lo calcula el código)', v === '5 km = 3,106856 mi', v);
  await escribirEn(p, V + ' input', '30 °C a °F'); v = await txt(p, V + ' [role="status"]');
  t('  «30 °C a °F» → 86 °F; y «2 kg a km» → no adivina', v === '30 °C = 86 °F' && /miden? |no se pasa/.test(await (async () => { await escribirEn(p, V + ' input', '2 kg a km'); return txt(p, V + ' [role="status"]'); })()), v);
  // 2.4 planilla con promedio
  r = await decir(p, 'armame una planilla de puntajes con promedio', 2600);
  const N = H('auto_planilla_notas');
  t('«armame una planilla de puntajes con promedio» → ⭐ armada', /⭐/.test(r) && await p.locator(N).count() === 1, r.slice(0, 200));
  for (const n of ['Ana 8', 'Juan 6,5', 'Luz 9']) await escribirEn(p, N + ' input', n);
  v = await txt(p, N + ' [role="status"]');
  t('  USADA: Ana 8, Juan 6,5, Luz 9 → «promedio 7,83 · mín 6,5 · máx 9»', /promedio 7,83 · mín 6,5 · máx 9/.test(v), v);
  // 2.5 contador
  r = await decir(p, 'armame un contador de personas', 2600);
  const Q = H('auto_contador_personas');
  t('«armame un contador de personas» → ⭐ armado', /⭐/.test(r) && await p.locator(Q).count() === 1, r.slice(0, 200));
  for (const k of ['mas', 'mas', 'mas', 'menos']) await p.click(Q + ' [data-contador="' + k + '"]');
  for (let i = 0; i < 4; i++) await p.click(Q + ' [data-contador="menos"]');
  t('  USADO: ＋＋＋− → 2, y con mínimo 0 no baja de 0', await txt(p, Q + ' [data-contador="visor"]') === '0');
  // 2.6 temporizador
  r = await decir(p, 'armame un temporizador de 5 minutos', 2600);
  const T = H('auto_temporizador');
  t('«armame un temporizador de 5 minutos» → ⭐ armado, marca 05:00,0', /⭐/.test(r) && await txt(p, T + ' [data-crono="visor"]') === '05:00,0', r.slice(0, 200));
  await p.click(T + ' [data-crono="iniciar"]'); await p.waitForTimeout(1200); v = await txt(p, T + ' [data-crono="visor"]');
  t('  USADO: cuenta hacia atrás (04:58 o 04:59)', /^04:5[89],\d$/.test(v), v);
  // 2.7 bloc de notas
  r = await decir(p, 'armame un bloc de notas', 2600);
  const B = H('auto_bloc');
  t('«armame un bloc de notas» → ⭐ armado', /⭐/.test(r) && await p.locator(B + ' textarea').count() === 1, r.slice(0, 200));
  await p.fill(B + ' textarea', 'Llevar el tester\nRepasar Ohm');
  t('  USADO: se escribe en varios renglones', (await p.inputValue(B + ' textarea')).split('\n').length === 2);
  t('7 pedidos nuevos → 7 llamadas al motor (una por pedido; el reuso no llamó)', log.auto.length - autoAntes === 7, log.auto.slice(autoAntes));
  t('  control: ninguno de los «armame…» fue a la charla del modelo', !log.charla.some(q => /armame/i.test(q)), log.charla);

  console.log('\n━━━ 2b) lo imposible, lo tramposo y lo que no es herramienta ━━━');
  const antesH = await p.locator('.nube-herramienta').count();
  r = await decir(p, 'armame un GPS', 2200);
  t('«armame un GPS» → de frente: «me falta el átomo «ubicacion»», sin simular nada', /me falta el átomo «ubicacion» \(leer la posición GPS del dispositivo\)/.test(r) && /no lo voy a simular/.test(r) && await p.locator('.nube-herramienta').count() === antesH, r.slice(0, 260));
  r = await decir(p, 'armame un localizador del celu', 2200);
  t('«armame un localizador del celu» → faltan «ubicacion» y «mapa»', /los átomos «ubicacion».*«mapa»/.test(r), r.slice(0, 200));
  r = await decir(p, 'armame un plano del aula', 2200);
  t('el motor inventa un átomo («lienzo») → la app lo detecta y dice que falta «lienzo»', /me falta el átomo «lienzo»/.test(r) && await p.locator('[data-herramienta="auto_plano"]').count() === 0, r.slice(0, 200));
  r = await decir(p, 'armame un saludador', 2200);
  t('receta TRAMPOSA (prop con código + el armador en un enlace) → NO se arma y dice por qué', /no pasó la validación/.test(r) && /onclick/.test(r) && await p.locator('[data-herramienta="auto_saludo"]').count() === 0, r.slice(0, 300));
  const charlaAntes = log.charla.length;
  r = await decir(p, 'armame un plan de estudio para física', 2600);
  t('«armame un plan de estudio para física» → no es herramienta: sigue a la charla (contesta el modelo)', /RESPUESTA_MODELO/.test(r) && log.charla.length === charlaAntes + 1 && !/⭐|🧩 No te puedo/.test(r), r.slice(0, 200));
  r = await decir(p, 'armame una calculadora', 2200);
  t('  control: la calculadora del catálogo se arma como siempre, sin el motor', /Te armé «🧮 Calculadora»/.test(r) && !/⭐/.test(r));

  console.log('\n━━━ 3) 🧠 lo que faltó: registro y propuesta ━━━');
  const c0 = log.charla.length, a0 = log.auto.length;
  r = await decir(p, '¿qué te faltó?', 900);
  t('«¿qué te faltó?» → el registro (3 pedidos) y la PROPUESTA nombra «ubicacion» (2 pedidos)', /Lo que me faltó \(3 pedidos/.test(r) && /Propuesta: sumar el átomo «ubicacion» \(leer la posición GPS del dispositivo\): lo necesitaron 2 pedidos/.test(r), r.slice(0, 500));
  r = await decir(p, 'acepto la propuesta', 900);
  t('«acepto la propuesta» → queda aceptada para la próxima actualización (no se reescribe sola)', /el átomo «ubicacion» queda aceptado/.test(r) && /no me reescribo sola/.test(r), r.slice(0, 200));
  const reg = await p.evaluate(() => JSON.parse(localStorage.getItem('mirror_faltantes') || 'null'));
  t('  el registro es inspeccionable (en este dispositivo): 3 pedidos + 1 aceptada', reg && reg.pedidos.length === 3 && reg.aceptadas.length === 1 && reg.aceptadas[0].atomo === 'ubicacion', reg);
  t('  lo contesta la app: ni el modelo ni el motor intervinieron', log.charla.length === c0 && log.auto.length === a0);
  t('sin errores de página', !(p._pe || []).length, p._pe);
  await h.close();
  console.log('\n' + (mal ? '❌ ROJO — ' + mal + ' de ' + (ok + mal) + ' fallaron' : '✅ TODO VERDE — ' + ok + ' casos'));
  process.exit(mal ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
