/* TEST v60 (27/12/2026) — LAS HERRAMIENTAS SE COMBINAN, en Node puro. Darío (15/12): «PERFECTO, TODO VA PARA LA PRÓXIMA V60!».
   Sus tres hallazgos del 15/12 con la frase exacta (el motor va simulado con lo que contestó en vivo), los átomos nuevos (tabla, grafico,
   word) y las recetas que pasaron al catálogo. Sobre la v50 da ROJO. */
const fs = require('fs'), path = require('path'), BASE = path.join(__dirname, '..');
const H = fs.readFileSync(path.join(BASE, 'PLATAFORMA', 'index.html'), 'utf8');
let ok = 0, bad = 0;
function t(l, c, e){ if (c) ok++; else { bad++; console.log('  ❌ ' + l + (e !== undefined ? '  → ' + String(typeof e === 'string' ? e : JSON.stringify(e)).slice(0, 260) : '')); } }
const fin = () => { console.log('\n' + (bad === 0 ? '✅ TODO VERDE — ' + ok + ' pruebas pasan (v60: herramientas que se combinan)' : '❌ ' + bad + ' fallos de ' + (ok + bad))); process.exit(bad ? 1 : 0); };
const N = path.join(process.env.REPO_RAIZ || path.join(BASE, '..'), 'atomos'), cat = JSON.parse(fs.readFileSync(path.join(N, 'catalogo.json'), 'utf8'));
const fi = id => cat.atomos.find(a => a.id === id) || {}, fab = id => { try { return require(path.join(N, id + '.js'))(); } catch(e){ return {}; } };
const J = o => JSON.stringify(o);
const re = n => { const m = new RegExp('const ' + n + ' = (/.*/i);').exec(H); return m ? eval(m[1]) : /(?!)/; };
console.log('\n━━━ A · «QUE MÁS TE FALTÓ?» (frase exacta) ━━━');
const F = re('NUBE_FALTO_RE');
['QUE MÁS TE FALTÓ?', 'que mas te falto', '¿Qué más te faltó?', '¿qué te faltó hoy?', '¿qué te faltó?', 'QUE TE FALTO'].forEach(q => t('«' + q + '» la contesta la app', F.test(q)));
['¿Qué más le faltó a Juan?', 'qué te faltó decir en la clase', 'me faltó tiempo'].forEach(q => t('control: «' + q + '» no', !F.test(q)));
console.log('\n━━━ B · pedido inequívoco o dudoso ━━━');
const C = re('NUBE_CLARA_RE');
['LISTA DE ASISTENCIA', 'CRONÓMETRO', 'una planilla de gastos', 'conversor de unidades', 'registro de lecturas', 'gráfico de ventas'].forEach(q => t('«' + q + '» es claro', C.test(q)));
['mapa conceptual', 'contador que me haga los impuestos', 'contador público', 'registro', 'plan de estudio', 'aplicaciones de la ley de Newton', 'saludador', 'tabla periódica'].forEach(q => t('control: «' + q + '» no es claro (respeta el «no» del motor)', !C.test(q)));
console.log('\n━━━ C · el motor contesta mal: un reintento, y nunca la charla ━━━');
const au = fab('autoensamble'), ar = fab('armador');
const sana = J({ id: 'lista_asistencia', nombre: '✅ Lista de asistencia', atomos: ['superficie', 'campo', 'lista'], pantalla: [{ id: 'n', atomo: 'campo' }, { id: 'l', atomo: 'lista', props: { casillas: true } }], enlaces: [{ cuando: 'n.enter', tomar: 'n', entregar_a: 'l', metodo: 'agregar', limpiar: true }] });
const VIVO = '• Yo\n• [ ] Compañero 1\n• [ ] Compañero 2';   // lo que contestó en vivo el 15/12
const correr = async (resp, claro) => { const pedidos = [], crudo = []; let r; try { r = await au.resolver('ARMAME UNA LISTA DE ASISTENCIA', { catalogo: cat, validar: ar.validar, claro, alResponder: x => crudo.push(x), preguntar: async (m, s) => { pedidos.push(s); const x = resp[pedidos.length - 1]; if (x instanceof Error) throw x; return x; } }); } catch(e){ r = { tipo: 'tiro', e: e.message }; } return { r, pedidos, crudo }; };
(async () => {
  let x = await correr([VIVO, sana], true);
  t('«ARMAME UNA LISTA DE ASISTENCIA»: charla → insiste UNA vez → receta', x.r.tipo === 'receta' && x.pedidos.length === 2, x.r);
  t('  el segundo pedido lleva el error y es más estricto', /SEGUNDO Y ÚLTIMO INTENTO/.test(x.pedidos[1] || '') && /no era un objeto JSON/.test(x.pedidos[1] || ''));
  t('  lo crudo de los dos intentos llega al registro', x.crudo.length === 2 && x.crudo[0].crudo === VIVO, x.crudo);
  x = await correr(['{"no_es_herramienta":true}', sana], true); t('«no_es_herramienta» → insiste → receta', x.r.tipo === 'receta' && x.pedidos.length === 2, x.r);
  x = await correr([VIVO, VIVO, sana], true); t('dos veces mal → «no_pudo» (ni charla ni tercer intento)', x.r.tipo === 'no_pudo' && x.pedidos.length === 2, x.r);
  x = await correr([VIVO, new Error('429')], true); t('el segundo no contesta → «no_pudo», dicho', x.r.tipo === 'no_pudo' && x.r.segundo === '429', x.r);
  x = await correr([new Error('caído')], true); t('control: motor caído de entrada → el error sube', x.r.tipo === 'tiro', x.r);
  x = await correr(['{"no_es_herramienta":true}', sana], false); t('control: dudoso + «no es» → se respeta, una sola llamada', x.r.tipo === 'no_es' && x.pedidos.length === 1, x.r);
  x = await correr([sana.replace('"n.enter"', '"n.toca"'), sana], false); t('receta con un error → se corrige con el detalle adentro', x.r.tipo === 'receta' && /evento que no existe/.test(x.pedidos[1] || ''), x.r);
  console.log('\n━━━ D · «ARMAME UN CRONÓMETRO» sin botones repetidos ━━━');
  const cr = { nombre: '⏱ Cronómetro', atomos: ['superficie', 'cronometro', 'boton'], pantalla: [{ id: 'c', atomo: 'cronometro' }, { id: 'b1', atomo: 'boton', props: { texto: 'Iniciar' } }, { id: 'b2', atomo: 'boton', props: { texto: 'Pausar' } }, { id: 'b3', atomo: 'boton', props: { texto: 'Reiniciar' } }], enlaces: [{ cuando: 'b1.toca', entregar_a: 'c', metodo: 'iniciar' }, { cuando: 'b2.toca', entregar_a: 'c', metodo: 'pausar' }, { cuando: 'b3.toca', entregar_a: 'c', metodo: 'reiniciar' }] };
  let r = au.normalizar(JSON.parse(J(cr)), cat, 'ARMAME UN CRONÓMETRO');
  t('los 3 botones de más se van, con sus enlaces y el átomo boton', J(r.pantalla.map(p => p.id)) === '["c"]' && r.enlaces.length === 0 && r.atomos.indexOf('boton') < 0 && !ar.validar(r, cat).length, r);
  const otro = JSON.parse(J(cr)); otro.atomos.push('lista'); otro.pantalla.push({ id: 'l', atomo: 'lista' }); otro.enlaces[0] = { cuando: 'b1.toca', tomar: 'c', entregar_a: 'l', metodo: 'agregar' };
  r = au.normalizar(otro, cat, 'x'); t('control: un botón que hace OTRA cosa (anotar el tiempo) se queda', r.pantalla.some(p => p.id === 'b1') && !r.pantalla.some(p => p.id === 'b2'), r.pantalla);
  t('la ficha y el prompt lo dicen', /YA TRAE/.test(fi('cronometro').description || '') && /YA TRAE/.test(au.prompt(cat, 'x').system));
  console.log('\n━━━ E · los átomos nuevos y su contrato ━━━');
  t('tabla da datos; grafico y word los reciben', fi('tabla').da_datos === true && fi('lista').da_datos === true && fi('grafico').recibe_datos === 'poner' && fi('word').recibe_datos === 'poner');
  t('lo que un átomo usa viene con él (tabla → calcular)', au.normalizar({ pantalla: [{ id: 't', atomo: 'tabla' }] }, cat, 'x').atomos.indexOf('calcular') >= 0);
  t('  y sin eso, el validador la rechaza', ar.validar({ id: 'x', nombre: 'x', atomos: ['superficie', 'tabla'], pantalla: [{ id: 't', atomo: 'tabla' }] }, cat).some(m => /necesita el átomo «calcular»/.test(m)));
  const c = fab('calcular'), cd = c.conDatos || (() => NaN);
  [['(nota_1+nota_2)/2', { nota_1: 8, nota_2: 6.5 }, 7.25], ['0,004+a', { a: 0.003 }, 0.007], ['4π^2*l/t^2', { l: 1, t: 2.006 }, 9.81065], ['x^2', { x: -3 }, 9], ['xsen(x)', { x: 1 }, 0.841471]].forEach(([e, v, q]) => { let y; try { y = cd(e, v, 'rad'); } catch(z){ y = z.message; } t('conDatos ' + e + ' = ' + q, Math.abs(y - q) < 1e-4, y); });
  t('  control: una variable que no existe no se adivina', (() => { try { cd('zz+1', { a: 1 }); return false; } catch(e){ return /no conozco/.test(e.message); } })());
  t('  control: sin variables sigue igual (3x4 = 12, sen(30) = 0,5)', c.ejecutar('3x4') === '= 12' && c.ejecutar('sen(30)') === '= 0,5');
  const g = fab('grafico'), le = g.leer || (() => ({}));
  t('grafico lee una tabla con nombres → barras', J(le('Alumno\tNota\nAna\t8\nJuan\t6,5')) === J({ rotulos: ['Ana', 'Juan'], series: [{ nombre: 'Nota', v: [8, 6.5] }] }));
  t('  dos columnas de números → x, y', (le('Largo\tPeríodo\n0,5\t1,42\n1\t2,01').x || {}).nombre === 'Largo');
  t('  asistencia → marcados y sin marcar', J((le('☑ Ana\n☐ Juan\n☑ Luz').series || [{}])[0].v) === '[2,1]');
  t('  control: texto sin números → lo dice', /no hay números/.test((le('hola\nchau') || {}).error || ''));
  const f1 = g.funcion ? g.funcion('1/x', -10, 10, c, 'rad') : { pts: [] }; t('función 1/x: en 0 no existe (no se une)', f1.pts.some(p => !isFinite(p[1])) && f1.hi < 20, f1.hi);
  t('  control: «hola» → no entiendo esa función', /no entiendo/.test(((g.funcion || (() => ({})))('hola', -1, 1, c, 'rad') || {}).error || ''));
  t('estadistica lee una tabla sin contar el encabezado', fab('estadistica').ejecutar('Alumno\tPromedio\nAna\t8\nJuan\t6') === '2 ítems · promedio 7 · mín 6 · máx 8 · suma 14', fab('estadistica').ejecutar('Alumno\tPromedio\nAna\t8\nJuan\t6'));
  const w = fab('word'), d = w.docx ? Buffer.from(w.docx({ titulo: 'Práctica <1> & "péndulo"', texto: '# Objetivo\nMedir g\n- un punto', datos: 'Alumno\tNota\nAna\t8', origen: 'Notas' })) : Buffer.alloc(0), s = d.toString('utf8');
  t('word arma un .docx (zip con document.xml, tabla y título escapado)', d.slice(0, 2).toString() === 'PK' && /word\/document\.xml/.test(s) && /<w:tbl>/.test(s) && /Práctica &lt;1&gt; &amp;/.test(s) && /Heading1/.test(s));
  console.log('\n━━━ F · las recetas que pasaron al catálogo ━━━');
  const rc = q => ((cat.recetas || []).find(x => new RegExp(x.pide, 'i').test(q)) || {}).id;
  [['ARMAME UNA LISTA DE ASISTENCIA', 'asistencia'], ['armame una planilla de notas con promedio', 'planilla_notas'], ['armame un graficador de funciones', 'graficador'], ['haceme un gráfico', 'grafico'], ['armame un informe en Word', 'informe_word']].forEach(([q, id]) => t('«' + q + '» → ' + id, rc(q) === id, rc(q)));
  ['armame una lista de 5 películas', 'necesito un informe en word sobre Newton', '¿Microsoft Word es caro?', 'la palabra word en inglés'].forEach(q => t('control: «' + q + '» no', !rc(q), rc(q)));
  fin();
})();
