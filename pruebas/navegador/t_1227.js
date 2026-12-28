// t_1227.js — build 2026-12-27.1 · LA v60: LAS HERRAMIENTAS SE COMBINAN. Darío (15/12, exacto): «PERFECTO, TODO VA PARA LA PRÓXIMA V60!».
//  1) sus 3 hallazgos del 15/12 con la frase EXACTA en mayúsculas; 2) combinaciones USADAS (el dato pasa de una a otra);
//  3) átomos poderosos (graficar función, Word) y 💾; 4) varias autoensambladas en un mensaje; 5) lo que tiene datos no se pierde.
// El motor va SIMULADO (RESP): con el motor real lo prueba Darío. Contra la v50 tiene que dar ROJO.
const { abrir } = require('./harness.js');
const fs = require('fs'), os = require('os'), path = require('path');
const CFG = { appName:'MANIFIESTOS', perfil:{ nombre:'ATIS' }, modos:{ mirror:'ATIS', tars:'MODO ANALÍTICO', jurado:'EXPERTO/EXAMINADOR', conn:'BASE' }, modeloPrincipal:'openai/gpt-oss-120b', motorPrincipal:'groq' };
let ok = 0, mal = 0;
function t(n, c, d){ if (c){ ok++; console.log('  ✅ ' + n); } else { mal++; console.log('  ❌ ' + n + (d !== undefined ? '  → ' + String(typeof d === 'string' ? d : JSON.stringify(d)).slice(0, 400) : '')); } }
const J = o => JSON.stringify(o), CORS = { 'access-control-allow-origin':'*' };
const VIVO = '• Yo\n• [ ] Compañero 1\n• [ ] Compañero 2';
const CONV = J({ id:'conversor', nombre:'📏 Conversor', atomos:['superficie','campo','texto','convertir'], pantalla:[{ id:'m', atomo:'campo' }, { id:'r', atomo:'texto' }], enlaces:[{ cuando:'m.enter', tomar:'m', pasar_por:'convertir', entregar_a:'r' }] });
// cada pedido, sus respuestas en orden (la última se repite)
const RESP = {
  'armame un cronómetro': [J({ id:'crono', nombre:'⏱ Cronómetro', atomos:['superficie','cronometro','boton'], pantalla:[{ id:'c', atomo:'cronometro' }, { id:'b1', atomo:'boton', props:{ texto:'Iniciar' } }, { id:'b2', atomo:'boton', props:{ texto:'Pausar' } }, { id:'b3', atomo:'boton', props:{ texto:'Reiniciar' } }],
    enlaces:[{ cuando:'b1.toca', entregar_a:'c', metodo:'iniciar' }, { cuando:'b2.toca', entregar_a:'c', metodo:'pausar' }, { cuando:'b3.toca', entregar_a:'c', metodo:'reiniciar' }] })],
  'armame un conversor de unidades': [VIVO, CONV],
  'armame un contador de vueltas': [VIVO],
  'armame una planilla de mediciones del péndulo': ['```json\n' + J({ id:'mediciones', nombre:'🔬 Mediciones del péndulo', atomos:['superficie','tabla'], pantalla:[{ id:'t', atomo:'tabla', props:{ columnas:[{ nombre:'Largo', tipo:'numero' }, { nombre:'Período', tipo:'numero' }, { nombre:'g', tipo:'cuenta', cuenta:'4*pi^2*largo/periodo^2' }], filas:3 } }] }) + '\n```'],
  'armame una herramienta para la clase de funciones': [J({ id:'clase_funciones', nombre:'📐 Clase de funciones', atomos:['superficie','campo','grafico','tabla','word'], pantalla:[{ id:'f', atomo:'campo', props:{ placeholder:'f(x)' } }, { id:'g', atomo:'grafico', props:{ tipo:'funcion', desde:-3, hasta:3 } }, { id:'v', atomo:'tabla', props:{ columnas:[{ nombre:'x', tipo:'numero' }, { nombre:'y', tipo:'cuenta', cuenta:'x^2-3' }], filas:2 } }, { id:'w', atomo:'word', props:{ titulo:'Clase de funciones' } }],
    enlaces:[{ cuando:'f.enter', tomar:'f', entregar_a:'g', metodo:'poner' }, { cuando:'v.cambia', tomar:'v', entregar_a:'w', metodo:'poner' }] })],
  'armame un saludo para mi tía': [J({ no_es_herramienta:true })]
};
const cta = {};
async function motorFalso(p){
  const log = { auto:[], charla:[] };
  await p.route('**/proxy/**', async route => {
    const b = JSON.parse(route.request().postData() || '{}'), ms = b.messages || [], sys = (ms.find(m => m.role === 'system') || {}).content || '', u = ((ms.filter(m => m.role === 'user').pop() || {}).content || '');
    let content = VIVO;
    if (/Sos el ARMADOR/.test(sys)){ const q = String((/«([^»]+)»/.exec(u) || [])[1] || '').toLowerCase(), L = RESP[q] || [J({ no_es_herramienta:true })]; const k = cta[q] = (cta[q] || 0) + 1; log.auto.push(q); content = L[Math.min(k, L.length) - 1]; }
    else log.charla.push(String(u));
    return route.fulfill({ status:200, contentType:'application/json', headers:CORS, body: J({ choices:[{ message:{ role:'assistant', content } }] }) });
  });
  return log;
}
async function decir(p, q, ms){ await p.evaluate(() => [...document.getElementById('chat').children].forEach(n => n.setAttribute('data-visto', '1'))); await p.fill('#inp', q); await p.keyboard.press('Enter'); await p.waitForTimeout(ms || 2200); return p.evaluate(() => [...document.getElementById('chat').children].filter(n => !n.hasAttribute('data-visto')).map(n => n.innerText).join('\n')); }
const H = id => '.nube-herramienta[data-herramienta="' + id + '"]';
const hay = (p, s) => p.locator(s).count();
const txt = async (p, s) => (await hay(p, s)) ? p.locator(s).first().innerText() : '(no está)';
const barras = (p, s) => p.evaluate(x => [...document.querySelectorAll(x + ' [data-barra]')].map(b => b.getAttribute('data-barra')), s);
const poner = async (p, s, col, i, v) => { try { await p.locator(s + ' input[data-col="' + col + '"]').nth(i).fill(v, { timeout:1500 }); } catch(e){} };
const tocar = async (p, s) => { try { await p.locator(s).first().click({ timeout:1500 }); } catch(e){} await p.waitForTimeout(150); };
async function bajar(p, sel){ try { const [dl] = await Promise.all([p.waitForEvent('download', { timeout:6000 }), p.locator(sel).first().click({ timeout:1500 })]); const dst = path.join(os.tmpdir(), 't1227_' + Date.now() + '_' + dl.suggestedFilename()); await dl.saveAs(dst); return { dst, nombre:dl.suggestedFilename(), s: fs.readFileSync(dst).toString('utf8') }; } catch(e){ return { nombre:'', s:'' }; } }
const cerrarTodo = async p => { await p.evaluate(() => nubeDesarmar()); await p.waitForTimeout(100); };
(async () => {
  const h = await abrir({ fb:true, cfg:CFG, wait:2500 }), p = h.page, log = await motorFalso(p); let r, v;

  console.log('\n━━━ 1) los hallazgos de Darío del 15/12, con su frase exacta ━━━');
  r = await decir(p, 'ARMAME UNA LISTA DE ASISTENCIA');
  t('«ARMAME UNA LISTA DE ASISTENCIA» → se arma, sin el motor y sin la lista de texto', await hay(p, H('asistencia')) === 1 && !/Compañero 1/.test(r) && !log.auto.length && !log.charla.length, r.slice(0, 200));
  for (const n of ['Ana', 'Juan', 'Luz']){ try { await p.fill(H('asistencia') + ' input[type=text]', n, { timeout:1500 }); await p.press(H('asistencia') + ' input[type=text]', 'Enter'); } catch(e){} }
  await tocar(p, H('asistencia') + ' input[aria-label="marcar Ana"]'); await tocar(p, H('asistencia') + ' input[aria-label="marcar Luz"]');
  t('  USADA: «✔ 2 de 3 marcados (faltan 1)»', /✔ 2 de 3 marcados \(faltan 1\)/.test(await txt(p, H('asistencia') + ' [role="status"]')));
  r = await decir(p, 'QUE MÁS TE FALTÓ?', 900); t('«QUE MÁS TE FALTÓ?» la contesta la app', /no me faltó nada/.test(r) && !log.charla.length, r.slice(0, 200));
  r = await decir(p, 'ARMAME UN CRONÓMETRO', 2600);
  t('«ARMAME UN CRONÓMETRO» → armado con SUS botones, sin los 3 repetidos', await hay(p, H('auto_crono') + ' [data-crono="iniciar"]') === 1 && await hay(p, H('auto_crono') + ' [data-nube="cuerpo"] button') === 3, await hay(p, H('auto_crono') + ' [data-nube="cuerpo"] button'));
  await tocar(p, H('auto_crono') + ' [data-crono="iniciar"]'); await p.waitForTimeout(1100); t('  y anda', /^00:0[1-9]/.test(await txt(p, H('auto_crono') + ' [data-crono="visor"]')));
  t('  la asistencia, con 3 nombres cargados, NO se perdió, y lo dice', await hay(p, H('asistencia') + ' li') === 3 && /Dejé abierta «✅ Lista de asistencia»/.test(r), r.slice(-200));
  const c0 = log.charla.length;
  r = await decir(p, 'ARMAME UN CONVERSOR DE UNIDADES', 2800); t('el motor charla → la app insiste una vez → armado', await hay(p, H('auto_conversor')) === 1 && cta['armame un conversor de unidades'] === 2, r.slice(0, 200));
  r = await decir(p, 'armame un contador de vueltas', 2800); t('charla dos veces → lo dice de frente; NO va a la charla ni muestra el invento', /no la pude armar/.test(r) && /dos veces/.test(r) && !/Compañero 1/.test(r) && log.charla.length === c0 && cta['armame un contador de vueltas'] === 2, r.slice(0, 300));
  r = await decir(p, '¿qué contestó el motor?', 900); t('  lo crudo quedó en el dispositivo y se puede ver', /contador de vueltas/.test(r) && /Compañero 1/.test(r) && log.charla.length === c0, r.slice(0, 250));
  r = await decir(p, 'armame un saludo para mi tía', 2600); t('control: lo dudoso que el motor niega sigue a la charla', log.charla.length === c0 + 1 && cta['armame un saludo para mi tía'] === 1, r.slice(0, 200));
  await cerrarTodo(p);

  console.log('\n━━━ 2) ⭐ combinaciones: el dato pasa de una herramienta a otra ━━━');
  let n0 = log.auto.length; const ch0 = log.charla.length;
  r = await decir(p, 'ARMAME UNA PLANILLA DE NOTAS, UN GRÁFICO Y UN INFORME EN WORD', 4500);
  const P = H('planilla_notas'), G = H('grafico_conectado'), W = H('informe_word');
  t('un mensaje → tres herramientas armadas y conectadas, sin el motor', await hay(p, P) === 1 && await hay(p, G) === 1 && await hay(p, W) === 1 && log.auto.length === n0 && log.charla.length === ch0, r.slice(0, 500));
  await poner(p, P, 'alumno', 0, 'Ana'); await poner(p, P, 'nota_1', 0, '8'); await poner(p, P, 'nota_2', 0, '9'); await poner(p, P, 'alumno', 1, 'Juan'); await poner(p, P, 'nota_1', 1, '6,5'); await poner(p, P, 'nota_2', 1, '7');
  t('  COMBINACIÓN 1 planilla → gráfico: Ana 8,5 y Juan 6,75 (promedios del código)', J(await barras(p, G)) === J(['Ana;8,5', 'Juan;6,75']), await barras(p, G));
  await poner(p, P, 'nota_2', 1, '10'); t('  en vivo: cambio la nota de Juan → 8,25', (await barras(p, G))[1] === 'Juan;8,25', await barras(p, G));
  t('  COMBINACIÓN 2 planilla → Word: la vista previa trae los datos', /Ana/.test(await txt(p, W + ' [data-word="datos"]')) && /8,25/.test(await txt(p, W + ' [data-word="datos"]')));
  await poner(p, P, 'nota_1', 2, 'ocho'); t('  «ocho» no se cuenta: se marca', await hay(p, P + ' input[aria-invalid="true"]') === 1); await poner(p, P, 'nota_1', 2, '');
  if (process.env.FOTO) await p.screenshot({ path: process.env.FOTO + '1.png' });
  const d = await bajar(p, W + ' [data-word="bajar"]'); t('  baja un .docx de verdad con la tabla y el promedio', /\.docx$/.test(d.nombre) && /^PK/.test(d.s) && /<w:tbl>/.test(d.s) && /8,25/.test(d.s) && /promedio 8,38/.test(d.s), d.nombre); if (process.env.FOTO && d.dst) fs.copyFileSync(d.dst, process.env.FOTO + '.docx');
  const g = await bajar(p, G + ' [data-nube="guardar"]');
  if (g.dst){ const ctx = await h.browser.newContext({ offline:true, acceptDownloads:true }), q = await ctx.newPage(), red = [], errs = []; q.on('request', x => { if (!/^(file|data|blob|about):/.test(x.url())) red.push(x.url()); }); q.on('pageerror', e => errs.push(e.message));
    await q.goto('file://' + g.dst); await q.waitForTimeout(600); await poner(q, P, 'alumno', 0, 'Sol'); await poner(q, P, 'nota_1', 0, '10');
    t('  💾 bajan juntas en un archivo; con file:// y sin red, siguen conectadas', J(await barras(q, G)) === J(['Sol;10']) && !red.length && !errs.length, { b: await barras(q, G), red, errs });
    const d2 = await bajar(q, W + ' [data-word="bajar"]'); t('  y desde ese archivo también baja el Word', /^PK/.test(d2.s) && /Sol/.test(d2.s), d2.nombre); await ctx.close(); } else t('  💾 bajan juntas en un archivo', false);
  await tocar(p, G + ' [data-nube="desconectar"]'); t('  «✂ desconectar» corta el cable y el gráfico queda vacío', (await barras(p, G)).length === 0 && await hay(p, G) === 1);
  await tocar(p, P + ' [data-nube="cerrar"]'); t('  si desarmo la planilla, el Word conserva los últimos datos y lo dice', /Ana/.test(await txt(p, W + ' [data-word="datos"]')) && /Quedaron los últimos datos/.test(await txt(p, W)));
  await cerrarTodo(p); t('  al desarmar todo no queda ningún átomo cargado', await p.evaluate(() => Object.keys(ATOMOS_NUBE.cargados).length + (ATOMOS_NUBE.cables || []).length) === 0);
  await decir(p, 'armame una lista de asistencia'); for (const n of ['Ana', 'Juan']){ try { await p.fill(H('asistencia') + ' input[type=text]', n, { timeout:1500 }); await p.press(H('asistencia') + ' input[type=text]', 'Enter'); } catch(e){} } await tocar(p, H('asistencia') + ' input[aria-label="marcar Juan"]');
  r = await decir(p, 'pasala a Word'); t('  COMBINACIÓN 3 asistencia → «pasala a Word»: Juan ☑, Ana ☐ y el conteo', /Juan\s*☑ sí/.test(await txt(p, W + ' [data-word="datos"]')) && /Ana\s*☐ no/.test(await txt(p, W + ' [data-word="datos"]')) && /1 de 2 marcados/.test(await txt(p, W + ' [data-word="datos"]')), r.slice(0, 200));
  r = await decir(p, 'ARMAME UNA LISTA DE ASISTENCIA'); t('  pedida de nuevo con datos: sigue la misma, no se borra', /ya está armada/.test(r) && await hay(p, H('asistencia') + ' li') === 2, r.slice(0, 200));
  t('  el mensaje del usuario aparece una sola vez', await p.evaluate(() => [...document.querySelectorAll('#chat .msg:not([data-visto])')].filter(n => /ARMAME UNA LISTA DE ASISTENCIA/.test(n.innerText)).length) === 1);
  await cerrarTodo(p); const ch1 = log.charla.length;
  await decir(p, 'graficala', 2400); t('control: «graficala» sin nada armado no arma nada', await hay(p, '.nube-herramienta') === 0 && log.charla.length === ch1 + 1);

  console.log('\n━━━ 3) átomos poderosos en herramientas autoensambladas ━━━');
  r = await decir(p, 'ARMAME UNA PLANILLA DE MEDICIONES DEL PÉNDULO', 2800); const M = H('auto_mediciones');
  t('⭐ una planilla que nadie escribió, armada desde la receta del motor (olvidó «calcular»: la app lo suma)', await hay(p, M) === 1, r.slice(0, 250));
  for (const [i, l, T] of [[0, '0,5', '1,42'], [1, '1', '2,006'], [2, '1,5', '2,46']]){ await poner(p, M, 'largo', i, l); await poner(p, M, 'periodo', i, T); }
  v = await txt(p, M + ' tbody'); t('  USADA: g la calcula el código por fila (9,81065 con L = 1 y T = 2,006)', /9,81065/.test(v), v);
  r = await decir(p, 'graficá las mediciones', 2400);
  t('  y se combina: el gráfico muestra 3 puntos', await hay(p, G + ' [data-punto]') === 3, r.slice(0, 200));
  try { await p.locator(G + ' select').selectOption('Período', { timeout:1500 }); } catch(e){} t('  elijo «Período»: (0,5; 1,42) está en el gráfico', await hay(p, G + ' [data-punto="0,5;1,42"]') === 1);
  if (process.env.FOTO) await p.screenshot({ path: process.env.FOTO + '2.png' });
  await cerrarTodo(p);
  await decir(p, 'ARMAME UNA HERRAMIENTA PARA LA CLASE DE FUNCIONES', 2800); const Z = H('auto_clase_funciones');
  const usarZ = async q => { try { await q.fill(Z + ' input[aria-label="f(x)"]', 'x^2-3', { timeout:1500 }); await q.press(Z + ' input[aria-label="f(x)"]', 'Enter'); } catch(e){} await poner(q, Z, 'x', 0, '2'); const w = await bajar(q, Z + ' [data-word="bajar"]'); return await hay(q, Z + ' [data-curva]') === 1 && /^PK/.test(w.s) && /<w:tbl>/.test(w.s) && />1<\/w:t>/.test(w.s); };
  t('⭐ autoensamblada con función + tabla + Word adentro: grafica x^2-3, calcula f(2) = 1 y baja el .docx', await usarZ(p));
  const bz = await bajar(p, Z + ' [data-nube="guardar"]'); if (bz.dst){ const ctx = await h.browser.newContext({ offline:true, acceptDownloads:true }), q = await ctx.newPage(); await q.goto('file://' + bz.dst); await q.waitForTimeout(500); t('  💾 bajada y sin red, hace lo mismo', await usarZ(q)); await ctx.close(); } else t('  💾 bajada y sin red, hace lo mismo', false);
  await cerrarTodo(p);
  r = await decir(p, 'armame un graficador de funciones'); const F = H('graficador'), nota = () => txt(p, F + ' [data-grafico] [role="status"]');
  t('graficador: arranca con sen(x), en radianes', await hay(p, F + ' [data-curva]') === 1 && /radianes/.test(await nota()), r.slice(0, 200));
  const fx = async q => { try { await p.fill(F + ' input[aria-label^="f(x)"]', q, { timeout:1500 }); } catch(e){} await tocar(p, F + ' button:has-text("graficar")'); };
  await fx('1/x'); const cam = await p.evaluate(s => { const e = document.querySelector(s); return e ? e.getAttribute('d') : ''; }, F + ' [data-curva]'); t('  1/x: la curva se corta en 0 (dos tramos, no una línea que los una)', (cam.match(/M/g) || []).length === 2, (cam.match(/M/g) || []).length);
  if (process.env.FOTO) await p.screenshot({ path: process.env.FOTO + '3.png' });
  await fx('alert(1)'); t('  control: «alert(1)» no se ejecuta: no la entiende', /no entiendo esa función/.test(await nota()));
  await cerrarTodo(p);

  console.log('\n━━━ 4) varias autoensambladas en un mismo mensaje ━━━');
  delete cta['armame un conversor de unidades']; n0 = log.auto.length; const ch2 = log.charla.length;
  r = await decir(p, 'ARMAME UN CRONÓMETRO, UN CONVERSOR DE UNIDADES Y CONTAME UN CHISTE', 6000);
  t('las dos quedan armadas y el chiste va solo al modelo', await hay(p, H('auto_crono')) === 1 && await hay(p, H('auto_conversor')) === 1 && log.charla.length > ch2 && !/CRON/i.test(log.charla.slice(ch2).join(' ')), { r: r.slice(0, 300), c: log.charla.slice(ch2) });
  try { await p.fill(H('auto_conversor') + ' input', '5 km a mi', { timeout:1500 }); await p.press(H('auto_conversor') + ' input', 'Enter'); } catch(e){} t('  y andan: 5 km = 3,106856 mi', /3,106856/.test(await txt(p, H('auto_conversor'))));
  t('  «¿Me armás una calculadora?» es el mismo pedido', /Te armé «🧮 Calculadora»/.test(await decir(p, '¿Me armás una calculadora?')));

  console.log('\n━━━ 5) el motor caído se dice una sola vez, y la propuesta trae su borrador ━━━');
  await p.evaluate(() => { nubeFaltoRegistrar('armame un GPS', [{ atomo:'ubicacion', para:'leer la posición' }], ''); });
  r = await decir(p, 'QUE MÁS TE FALTÓ?', 900); t('la propuesta nombra «ubicacion»', /sumar el átomo «ubicacion»/.test(r), r.slice(0, 200));
  await p.fill('#inp', 'bajame la propuesta'); const [bo] = await Promise.all([p.waitForEvent('download', { timeout:4000 }).catch(() => null), p.keyboard.press('Enter')]); let bj = null; if (bo){ const f = path.join(os.tmpdir(), 't1227_prop.json'); await bo.saveAs(f); bj = JSON.parse(fs.readFileSync(f, 'utf8')); }
  t('«bajame la propuesta» → ficha en borrador y el pedido real como caso', bj && bj.ficha.name === 'ubicacion' && bj.ficha.estado === 'propuesto' && bj.banco[0].pedido === 'armame un GPS', bj);
  await p.unroute('**/proxy/**'); await p.route('**/proxy/**', x => x.fulfill({ status:500, contentType:'application/json', headers:CORS, body: J({ error:{ message:'caído (sin servicio).' } }) }));
  r = await decir(p, 'armame un temporizador', 9000); t('motor caído: se dice, sin «).)» repetido', /no contestó/.test(r) && !/\)?\.\)/.test(r), r.slice(0, 400));
  t('sin errores de página', !(p._pe || []).length, p._pe);
  await h.close();
  console.log('\n' + (mal ? '❌ ROJO — ' + mal + ' de ' + (ok + mal) + ' fallaron' : '✅ TODO VERDE — ' + ok + ' casos')); process.exit(mal ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
