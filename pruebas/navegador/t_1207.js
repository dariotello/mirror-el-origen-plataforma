// t_1207.js — build 2026-12-07.1: la 🧮 científica COMPACTA (observaciones 1 y 2 de la auditoría en vivo de Darío, 1/12, Edge).
// Lo que vio Darío: escribió la cuenta con el teclado, tocó «=» y el resultado NO se veía: quedaba debajo de las 35 teclas
// y había que bajar. Pidió (exacto): «ANOTA LAS OBSERVACIONES QUE ENCONTRASTES Y AUDITASTE PARA LA PRÓXIMA ACTUALIZACIÓN».
// Compuerta: en una laptop (1366×640 de página útil), después de tocar «=», el resultado está a la vista SIN scroll y la cuenta
// sigue dando = 0,5; el panel entero entra en la pantalla. Sobre la 2026-12-01.1 tiene que dar ROJO. Lleva CONTROLES.
const { abrir } = require('./harness.js');
const CFG = { appName:'MANIFIESTOS', perfil:{ nombre:'ATIS' }, modos:{ mirror:'ATIS', tars:'MODO ANALÍTICO', jurado:'EXPERTO/EXAMINADOR', conn:'BASE' }, modeloPrincipal:'openai/gpt-oss-120b', motorPrincipal:'groq' };
let ok = 0, mal = 0;
function t(n, c, d){ if (c){ ok++; console.log('  ✅ ' + n); } else { mal++; console.log('  ❌ ' + n + (d !== undefined ? '  → ' + String(typeof d === 'string' ? d : JSON.stringify(d)).slice(0, 400) : '')); } }
const CORS = { 'access-control-allow-origin':'*' };
async function groqFalso(p, fn){ const log = []; await p.route('**/proxy/groq', async route => { const b = JSON.parse(route.request().postData() || '{}'); const ult = (b.messages || []).filter(m => m.role === 'user').pop(); const q = ult && typeof ult.content === 'string' ? ult.content : ''; if (log[log.length - 1] !== q) log.push(q); return route.fulfill({ status:200, contentType:'application/json', headers:CORS, body: JSON.stringify({ choices:[{ message:{ role:'assistant', content: fn(q) } }] }) }); }); return log; }
async function decir(p, q, ms){ await p.evaluate(() => [...document.getElementById('chat').children].forEach(n => n.setAttribute('data-visto', '1'))); await p.fill('#inp', q); await p.keyboard.press('Enter'); await p.waitForTimeout(ms || 1700); return p.evaluate(() => [...document.getElementById('chat').children].filter(n => !n.hasAttribute('data-visto')).map(n => n.innerText).join('\n')); }
const C = '.nube-herramienta[data-herramienta="calculadora_cientifica"]';
// ¿la caja está entera a la vista? (dentro de la ventana y de cada contenedor con scroll que la envuelve)
const aLaVista = (p, sel) => p.evaluate(s => { const el = document.querySelector(s); if (!el) return { ok:false, por:'no existe' }; const r = el.getBoundingClientRect();
  if (r.height === 0) return { ok:false, por:'alto 0' };
  if (r.top < 0 || r.bottom > innerHeight) return { ok:false, por:'fuera de la ventana', top:r.top, bottom:r.bottom, alto:innerHeight };
  for (let a = el.parentElement; a; a = a.parentElement){ const cs = getComputedStyle(a); if (/(auto|scroll)/.test(cs.overflowY)){ const q = a.getBoundingClientRect(); if (r.top < q.top - 1 || r.bottom > q.bottom + 1) return { ok:false, por:'tapado por el scroll de ' + (a.id || a.className), top:r.top, bottom:r.bottom, cajaTop:q.top, cajaBottom:q.bottom }; } }
  return { ok:true, top:r.top, bottom:r.bottom }; }, sel);
(async () => {
  for (const vp of [{ width:1366, height:640, n:'laptop 1366×768' }, { width:390, height:740, n:'celular' }]){
    console.log('\n━━━ ' + vp.n + ' · «armame una calculadora científica» → sen(30) con el teclado → «=» ━━━');
    const h = await abrir({ fb:true, cfg:CFG, wait:2500, viewport:{ width:vp.width, height:vp.height } }); const p = h.page;
    const log = await groqFalso(p, () => 'RESPUESTA_MODELO');
    const r = await decir(p, 'armame una calculadora científica', 2800);
    t('la arma la app (control: el modelo no interviene)', /Te armé «🧮 Calculadora científica»/.test(r) && log.length === 0, r.slice(0, 200));
    for (const k of ['sen(', '3', '0', ')']) await p.click(C + ' [data-tecla="' + k + '"]');
    await p.click(C + ' button:has-text("=")'); await p.waitForTimeout(250);
    const res = await p.evaluate(c => document.querySelector(c + ' [role="status"]').innerText, C);
    t('  control: = 0,5 (la cuenta sigue bien)', res === '= 0,5', res);
    const v = await aLaVista(p, C + ' [role="status"]');
    t('  tocar «=» deja el resultado A LA VISTA, sin scroll', v.ok, v);
    const orden = await p.evaluate(c => { const cu = document.querySelector(c + ' [data-nube="cuerpo"]'); const hijos = [...cu.children]; const i = s => hijos.indexOf(cu.querySelector(s)); return { igual: hijos.findIndex(n => n.tagName === 'BUTTON' && n.textContent.trim() === '='), res: i('[role="status"]'), teclado: hijos.findIndex(n => n.querySelector && n.querySelector('[data-tecla]')) }; }, C);
    t('  el resultado va pegado al «=» y antes del teclado', orden.res === orden.igual + 1 && orden.teclado > orden.res, orden);
    if (vp.width > 600){
      const m = await p.evaluate(c => ({ panel: document.querySelector(c + ' .bubble').getBoundingClientRect().height, chat: document.getElementById('chat').getBoundingClientRect().height }), C);
      t('  panel compacto: entra ENTERO en el chat de la laptop', m.panel <= m.chat, { panel: Math.round(m.panel), chat: Math.round(m.chat) });
    }
    const teclas = await p.locator(C + ' [data-tecla]').count();
    t('  control: siguen las 35 teclas', teclas === 35, teclas);
    await h.close();
  }
  console.log('\n' + (mal ? '❌ ROJO — ' + mal + ' de ' + (ok + mal) + ' fallaron' : '✅ TODO VERDE — ' + ok + ' casos'));
  process.exit(mal ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
