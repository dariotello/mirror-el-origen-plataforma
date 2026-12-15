// t_1201.js — build 2026-12-01.x: VARIAS ÓRDENES EN UN MENSAJE (v40-ordenes) + versión sin inflar.
// Hallazgo 1 de la auditoría en vivo de Darío (23/11, 19:55, Edge), frase EXACTA en un mensaje:
//   «Me pasás el mail de Laura? armame una calculadora, armame una lista de tareas, DORMÍ PIEZA AGENDA,¿qué piezas tenés?»
// La 23.1 contestó solo las piezas; el resto lo inventó el modelo. Hallazgo 2 (19:58): «por que sos mejopr que las otras versiones?»
// → el modelo dijo «más rápida y precisa» (nadie lo midió). Sobre la 2026-11-23.1 tiene que dar ROJO. Lleva CONTROLES.
const { abrir } = require('./harness.js');
const CFG = { appName:'MANIFIESTOS', perfil:{ nombre:'ATIS' }, modos:{ mirror:'ATIS', tars:'MODO ANALÍTICO', jurado:'EXPERTO/EXAMINADOR', conn:'BASE' }, modeloPrincipal:'openai/gpt-oss-120b', motorPrincipal:'groq' };
const AG = { 'laura pena': { nombre:'Laura Peña', email:'laura.pena00@gmail.com', tel:'+5492984112233' } };
const LS = { mirror_agenda: JSON.stringify(AG) };
const DARIO = 'Me pasás el mail de Laura? armame una calculadora, armame una lista de tareas, DORMÍ PIEZA AGENDA,¿qué piezas tenés?';
// lo que contestó el modelo en vivo el 23/11: si llega a pantalla, la app dejó pasar el invento
const INVENTO = 'No tengo el mail de Laura, ¿me lo podés pasar? Ya tengo lista la tarjeta de la calculadora (solo la tenés que abrir). Para la lista de tareas, ¿qué cosas querés que apunte?';
let ok = 0, mal = 0;
function t(n, c, d){ if (c){ ok++; console.log('  ✅ ' + n); } else { mal++; console.log('  ❌ ' + n + (d !== undefined ? '  → ' + String(typeof d === 'string' ? d : JSON.stringify(d)).slice(0, 400) : '')); } }
const CORS = { 'access-control-allow-origin':'*' };
async function groqFalso(p, fn){ const log = []; await p.route('**/proxy/groq', async route => { const b = JSON.parse(route.request().postData() || '{}'); const ult = (b.messages || []).filter(m => m.role === 'user').pop(); const q = ult && typeof ult.content === 'string' ? ult.content : ''; if (log[log.length - 1] !== q) log.push(q); /* un mismo turno puede llamar dos veces: cuenta como uno */ return route.fulfill({ status:200, contentType:'application/json', headers:CORS, body: JSON.stringify({ choices:[{ message:{ role:'assistant', content: fn(q) } }] }) }); }); return log; }
async function decir(p, q, ms){ await p.evaluate(() => [...document.getElementById('chat').children].forEach(n => n.setAttribute('data-visto', '1'))); await p.fill('#inp', q); await p.keyboard.press('Enter'); await p.waitForTimeout(ms || 1700); return p.evaluate(() => [...document.getElementById('chat').children].filter(n => !n.hasAttribute('data-visto')).map(n => n.innerText).join('\n')); }
const burbujasUsuario = (p, txt) => p.evaluate(x => [...document.querySelectorAll('#chat .msg.user, #chat .msg.u')].filter(n => n.innerText.indexOf(x) >= 0).length, txt);
const estado = p => p.evaluate(() => ({ cargados: Object.keys(ATOMOS_NUBE.cargados).sort(), paneles: [...document.querySelectorAll('.nube-herramienta')].map(n => n.getAttribute('data-herramienta')), dormidas: JSON.parse(localStorage.getItem('mirror_piezas_dormidas') || '[]') }));
(async () => {
  console.log('\n━━━ A · la frase EXACTA de Darío: cada orden por su camino, en orden, sin inventos ━━━');
  { const h = await abrir({ fb:true, cfg:CFG, ls:LS, wait:2500 }); const p = h.page;
    const log = await groqFalso(p, () => INVENTO);
    const r = await decir(p, DARIO, 5500);
    const e = await estado(p);
    t('el mail de Laura lo da la app (laura.pena00@gmail.com)', /laura\.pena00@gmail\.com/.test(r), r.slice(0, 600));
    t('  con la tarjeta ✉', await p.evaluate(() => [...document.querySelectorAll('#chat a')].some(a => /^mailto:laura\.pena00@gmail\.com/.test(a.getAttribute('href') || ''))));
    t('la calculadora quedó ARMADA de verdad (panel en la charla)', e.paneles.indexOf('calculadora') >= 0 && /Te armé «🧮 Calculadora»/.test(r), e);
    t('la lista de tareas quedó ARMADA de verdad, junto con la calculadora (pedidas juntas)', e.paneles.indexOf('lista') >= 0 && e.paneles.length === 2 && /Te armé «📝 Lista de tareas»/.test(r), e);
    t('la pieza de agenda quedó DORMIDA', e.dormidas.indexOf('dato_agenda') >= 0 && /quedó dormida/.test(r), e);
    t('«¿qué piezas tenés?» lo contesta la app, con la agenda ya dormida', /En mí \(el núcleo\)/.test(r) && /⚪ Dato de agenda/.test(r), r.slice(-900));
    t('  en ORDEN: mail → calculadora → lista → dormir → piezas', (() => { const i = [r.search(/laura\.pena00/), r.indexOf('Te armé «🧮'), r.indexOf('Te armé «📝'), r.search(/quedó dormida/), r.indexOf('En mí (el núcleo)')]; return i.every(x => x >= 0) && i.every((x, k) => !k || x > i[k - 1]); })());
    t('NADA de esto fue al modelo (no hubo charla que mandarle)', log.length === 0, log);
    t('ni una frase inventada en pantalla («No tengo el mail», «tarjeta de la calculadora», «¿qué cosas querés que apunte?»)', !/No tengo el mail|tarjeta de la calculadora|qu[eé] cosas quer[eé]s que apunte/.test(r), r.slice(0, 300));
    t('el mensaje del usuario aparece UNA sola vez', await burbujasUsuario(p, 'armame una calculadora') === 1, await burbujasUsuario(p, 'armame una calculadora'));
    // las dos herramientas funcionan, y desarmar una no rompe la otra (átomos compartidos)
    await p.fill('.nube-herramienta[data-herramienta="calculadora"] input', '(3+4)*2'); await p.press('.nube-herramienta[data-herramienta="calculadora"] input', 'Enter'); await p.waitForTimeout(250);
    t('  la calculadora funciona: (3+4)*2 → = 14', /= 14/.test(await p.evaluate(() => document.querySelector('.nube-herramienta[data-herramienta="calculadora"]').innerText)));
    await p.click('.nube-herramienta[data-herramienta="calculadora"] [data-nube="cerrar"]'); await p.waitForTimeout(400);
    let e2 = await estado(p);
    t('  «✕ desarmar» la calculadora: suelta texto y calcular, pero NO lo que usa la lista (superficie, campo, botón)', e2.paneles.join() === 'lista' && ['superficie', 'campo', 'boton', 'lista', 'armador'].every(a => e2.cargados.indexOf(a) >= 0) && e2.cargados.indexOf('calcular') < 0 && e2.cargados.indexOf('texto') < 0, e2);
    await p.fill('.nube-herramienta[data-herramienta="lista"] input', 'comprar pan'); await p.press('.nube-herramienta[data-herramienta="lista"] input', 'Enter'); await p.waitForTimeout(250);
    t('  la lista sigue andando: una tarea agregada', await p.evaluate(() => document.querySelectorAll('.nube-herramienta[data-herramienta="lista"] li').length) === 1);
    await p.click('.nube-herramienta[data-herramienta="lista"] [data-nube="cerrar"]'); await p.waitForTimeout(400);
    e2 = await estado(p);
    t('  y al desarmar la lista no queda NADA cargado', e2.paneles.length === 0 && e2.cargados.length === 0, e2);
    t('sin errores de página', !(p._pe || []).length && !(await p.evaluate(() => window.__errores)).length, [p._pe, await p.evaluate(() => window.__errores)]);
    await h.close(); }
  console.log('\n━━━ B · órdenes + charla: la charla va al modelo SIN las órdenes, y el modelo no se adjudica nada ━━━');
  { const h = await abrir({ fb:true, cfg:CFG, ls:LS, wait:2500 }); const p = h.page;
    const log = await groqFalso(p, q => /chiste/i.test(q) ? 'Ya te armé la calculadora, la tenés abierta. Ahí va el chiste: ¿qué le dijo un átomo a otro? ¡Cuidá tus electrones!' : 'RESPUESTA_MODELO');
    const r = await decir(p, 'armame una calculadora y contame un chiste de física', 4500);
    t('la calculadora la arma la app', /Te armé «🧮 Calculadora»/.test(r) && (await estado(p)).paneles.join() === 'calculadora', r.slice(0, 400));
    t('al modelo va SOLO «contame un chiste de física» (sin la orden)', log.length === 1 && /chiste/i.test(log[0]) && !/calculadora/i.test(log[0]), log);
    t('el chiste llega', /electrones/.test(r), r.slice(-300));
    t('guardia: la frase «Ya te armé la calculadora» del modelo se DESCARTA', !/Ya te arm[eé] la calculadora/.test(r), r);
    t('el mensaje del usuario aparece una sola vez', await burbujasUsuario(p, 'contame un chiste') === 1);
    await h.close(); }
  console.log('\n━━━ C · guardia siempre activa: el modelo no niega un contacto que está en la agenda ━━━');
  { const h = await abrir({ fb:true, cfg:CFG, ls:LS, wait:2500 }); const p = h.page;
    await groqFalso(p, () => 'Laura es una gran persona. No tengo el mail de Laura, ¿me lo podés pasar? Mandale saludos.');
    const r = await decir(p, 'contame algo lindo sobre mi amiga Laura que la quiero mucho', 2500);
    t('«No tengo el mail de Laura» se descarta (Laura está en la agenda); lo demás queda', !/No tengo el mail/.test(r) && /gran persona/.test(r) && /saludos/.test(r), r);
    await h.close(); }
  console.log('\n━━━ D · hallazgo 2: «por que sos mejopr que las otras versiones?» lo contesta la app, sin inflar ━━━');
  { const h = await abrir({ fb:true, cfg:CFG, ls:LS, wait:2500 }); const p = h.page;
    const log = await groqFalso(p, () => 'Tengo piezas más afinadas. Eso me hace más rápida y precisa que versiones anteriores.');
    let r = await decir(p, 'por que sos mejopr que las otras versiones?', 2200);
    t('frase EXACTA (con «mejopr»): la contesta la app, sin el modelo', log.length === 0 && /Por qué soy mejor/.test(r), r.slice(0, 300));
    t('  dice que el motor es el mismo y que «más precisa» no se midió', /motor de IA es el mismo/.test(r) && /no lo medimos/.test(r) && /openai\/gpt-oss-120b/.test(r), r.slice(0, 500));
    // v50 (15/12): la novedad real del build ahora es la de la v50; se mira contra lo que dice el ARCHIVO (build y 2ª novedad), no una fecha fija
    { const F = require('fs').readFileSync(process.env.FILE, 'utf8'), B = /const APP_BUILD = '([^']+)'/.exec(F)[1], N2 = JSON.parse(/const APP_NOVEDADES = (\[[^\n]*\]);/.exec(F)[1])[1];
      t('  y trae la novedad REAL del build (la del archivo)', r.indexOf('build ' + B) >= 0 && r.indexOf(N2.slice(0, 40)) >= 0, r.slice(0, 600)); }
    t('  sin «más rápida y precisa»', !/m[aá]s r[aá]pida y precisa/.test(r));
    r = await decir(p, '¿por qué sos mejor que las versiones anteriores?', 2200);
    t('bien escrita también', log.length === 0 && /Por qué soy mejor/.test(r), r.slice(0, 200));
    await h.close(); }
  console.log('\n━━━ E · CONTROLES: lo que NO tiene que agarrar ━━━');
  { const h = await abrir({ fb:true, cfg:CFG, ls:LS, wait:2500 }); const p = h.page;
    const log = await groqFalso(p, () => 'RESPUESTA_MODELO');
    let r = await decir(p, 'armame una lista de 5 películas, que sean de ciencia ficción', 2200);
    t('«armame una lista de 5 películas, que sean de ciencia ficción» sigue siendo del modelo (no arma nada)', log.length === 1 && /RESPUESTA_MODELO/.test(r) && (await estado(p)).paneles.length === 0, r.slice(0, 200));
    r = await decir(p, '¿Me pasás el mail de Laura?', 2200);
    t('cada orden SOLA sigue andando: el mail de Laura', /laura\.pena00@gmail\.com/.test(r) && log.length === 1, r.slice(0, 200));
    r = await decir(p, 'armame una calculadora', 2500);
    t('  «armame una calculadora» sola', /Te armé «🧮 Calculadora»/.test(r));
    r = await decir(p, 'armame una lista de tareas', 2500);
    t('  pedida APARTE, la lista REEMPLAZA a la calculadora (una por vez, como antes)', /Te armé «📝 Lista de tareas»/.test(r) && (await estado(p)).paneles.join() === 'lista', await estado(p));
    const n = log.length;
    r = await decir(p, 'hoy fui al médico, después pasé por la verdulería y compré tomates, ¿qué puedo cocinar?', 2200);
    t('charla con comas y sin órdenes → al modelo entera, una sola vez', log.length === n + 1 && /verduler/.test(log[log.length - 1]) && /RESPUESTA_MODELO/.test(r), log.slice(n));
    r = await decir(p, 'ciencia ficción: decime 3 libros, 3 películas y una serie', 2200);
    t('«decime 3 libros…» no se toma como orden de la app', log.length === n + 2, log.slice(n));
    r = await decir(p, 'explicame la tabla periódica', 2000);
    t('«explicame la tabla periódica» es del modelo', log.length === n + 3);
    await p.evaluate(() => { try { nubeDesarmar(); } catch(e){} });
    await h.close(); }
  console.log('\n━━━ F · «QUIERO HERRAMIENTAS PODEROSAS»: la 🧮 calculadora científica, armada desde la nube (el index no crece) ━━━');
  { const h = await abrir({ fb:true, cfg:CFG, ls:LS, wait:2500 }); const p = h.page;
    const log = await groqFalso(p, () => 'RESPUESTA_MODELO');
    let r = await decir(p, 'armame una calculadora científica', 2800);
    const C = '.nube-herramienta[data-herramienta="calculadora_cientifica"]';
    t('«armame una calculadora científica» → la arma la app con átomos de la nube', /Te armé «🧮 Calculadora científica»/.test(r) && log.length === 0 && await p.locator(C).count() === 1, r.slice(0, 300));
    t('  trajo el teclado y el interruptor de la nube', ['teclado.js', 'interruptor.js', 'recetas/calculadora_cientifica.json'].every(x => h.srv._nube.indexOf(x) >= 0), h.srv._nube);
    const res = () => p.evaluate(c => document.querySelector(c + ' [role="status"]').innerText, C);
    const cuenta = async q => { await p.fill(C + ' input', q); await p.press(C + ' input', 'Enter'); await p.waitForTimeout(200); return res(); };
    // con el TECLADO: sen ( 3 0 ) =
    for (const k of ['sen(', '3', '0', ')']) await p.click(C + ' [data-tecla="' + k + '"]');
    t('  con el teclado: «sen(30)» queda escrito', await p.inputValue(C + ' input') === 'sen(30)', await p.inputValue(C + ' input'));
    await p.click(C + ' button:has-text("=")'); await p.waitForTimeout(200);
    t('  = 0,5 (en DEG)', await res() === '= 0,5', await res());
    await p.click(C + ' [data-tecla="⌫"]');
    t('  ⌫ borra uno', await p.inputValue(C + ' input') === 'sen(30');
    t('  log(1000) = 3', await cuenta('log(1000)') === '= 3');
    t('  ln(e) = 1', await cuenta('ln(e)') === '= 1');
    t('  √2 ≈ 1,41421356', /^= 1,41421356/.test(await cuenta('√2')));
    t('  5! = 120', await cuenta('5!') === '= 120');
    t('  tan(90) → «no está definida», sin número inventado', /no está definida/.test(await cuenta('tan(90)')));
    await p.click(C + ' [data-valor="#deg"]'); await p.waitForTimeout(200);
    t('  el interruptor pasa a RAD y lo dice', /radianes/.test(await res()) && await p.locator(C + ' [data-valor="#rad"]').count() === 1, await res());
    t('  RAD: cos(π) = −1', await cuenta('cos(π)') === '= −1', await res());
    t('  control: «alert(1)» → no adivina ni ejecuta', /^No entiendo esa cuenta/.test(await cuenta('alert(1)')));
    await p.click(C + ' [data-nube="cerrar"]'); await p.waitForTimeout(400);
    t('  «✕ desarmar» → no queda nada cargado', (await estado(p)).cargados.length === 0 && (await estado(p)).paneles.length === 0, await estado(p));
    r = await decir(p, '¿cuánto sale una calculadora científica?', 2000);
    t('control: «¿cuánto sale una calculadora científica?» es del modelo', log.length === 1 && /RESPUESTA_MODELO/.test(r), r.slice(0, 200));
    await h.close(); }
  console.log('\n' + (mal ? '❌ ROJO — ' + mal + ' de ' + (ok + mal) + ' fallaron' : '✅ TODO VERDE — ' + ok + ' casos'));
  process.exit(mal ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
