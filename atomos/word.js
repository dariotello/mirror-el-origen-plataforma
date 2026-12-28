/* ☁ ÁTOMO DE LA NUBE «word» v1.0 — GENERADO por armar.js desde nube/atomos/word/codigo.js. NO SE EDITA A MANO.
   Lo trae el cargador del núcleo (organos/cargador) cuando un pedido lo necesita, y lo suelta al terminar. */
(function(){
var fabrica = function(){
/* ☁ ÁTOMO DE PANTALLA «word» (v60, 27/12/2026 · orden de Darío del 21/11: «…COMO RESULTADO TENÉS UN ARCHIVO WORD») — un informe con título,
   texto y los DATOS de otra herramienta, y el botón «⬇ bajar Word» que entrega un .docx DE VERDAD. No es el programa Word de Microsoft: es un
   archivo con su formato, que se arma en el navegador (un zip con XML), sin librerías, sin servidor y sin mandar nada a ningún lado.
   «poner» recibe el «valor» de una tabla o de una lista: va como tabla del Word, con un resumen que calcula el átomo «estadistica»
   (usa: estadistica). En el texto, un renglón que empieza con «# » es un subtítulo y con «- » un punto de lista. */
function _x(s){ return String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '').replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
const CRC = (function(){ const t = []; for (let n = 0; n < 256; n++){ let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function _crc(b){ let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function zip(arch){   // zip sin comprimir («store»): lo abren Word, LibreOffice y Google Docs
  const te = new TextEncoder(), out = [], dir = []; let pos = 0;
  const n = function(v, k){ const r = []; for (let i = 0; i < k; i++) r.push((v >>> (8 * i)) & 255); return r; }, junta = function(a){ const u = new Uint8Array(a.reduce(function(s, x){ return s + x.length; }, 0)); let p = 0; a.forEach(function(x){ u.set(x, p); p += x.length; }); return u; };
  arch.forEach(function(a){ const nom = te.encode(a[0]), dat = te.encode(a[1]), crc = _crc(dat), com = [].concat(n(20, 2), n(0x800, 2), n(0, 2), n(0, 2), n(0x5C21, 2), n(crc, 4), n(dat.length, 4), n(dat.length, 4), n(nom.length, 2), n(0, 2));
    const loc = junta([new Uint8Array(n(0x04034b50, 4).concat(com)), nom, dat]); dir.push(junta([new Uint8Array(n(0x02014b50, 4).concat(n(20, 2), com, n(0, 2), n(0, 2), n(0, 2), n(0, 4), n(pos, 4))), nom])); out.push(loc); pos += loc.length; });
  const d = junta(dir); return junta(out.concat([d, new Uint8Array(n(0x06054b50, 4).concat(n(0, 4), n(arch.length, 2), n(arch.length, 2), n(d.length, 4), n(pos, 4), n(0, 2)))]));
}
function _p(t, est, neg){ return '<w:p>' + (est ? '<w:pPr><w:pStyle w:val="' + est + '"/></w:pPr>' : '') + '<w:r>' + (neg ? '<w:rPr><w:b/></w:rPr>' : '') + '<w:t xml:space="preserve">' + _x(t) + '</w:t></w:r></w:p>'; }
function filasDe(txt){   // el «valor» de otra pieza → filas con encabezado
  const L = String(txt == null ? '' : txt).split('\n').filter(function(l){ return l.trim(); }); if (!L.length) return [];
  if (L[0].indexOf('\t') >= 0) return L.map(function(l){ return l.split('\t'); });
  if (L.every(function(l){ return /^[☑☐]/.test(l); })) return [['Nombre', 'Marcado']].concat(L.map(function(l){ return [l.slice(1).trim(), l[0] === '☑' ? '☑ sí' : '☐ no']; }));
  return L.map(function(l){ return [l.replace(/^~\s*/, '')]; });
}
function _tabla(fs){
  const nc = Math.max.apply(null, fs.map(function(f){ return f.length; })), an = Math.floor(9000 / nc); if (nc < 2) return fs.map(function(f){ return _p('•  ' + f[0], 'Punto'); }).join('');
  return '<w:tbl><w:tblPr><w:tblW w:w="' + an * nc + '" w:type="dxa"/><w:tblBorders>' + ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(function(k){ return '<w:' + k + ' w:val="single" w:sz="4" w:space="0" w:color="999999"/>'; }).join('') + '</w:tblBorders><w:tblCellMar><w:left w:w="100" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>' + new Array(nc + 1).join('<w:gridCol w:w="' + an + '"/>') + '</w:tblGrid>'
    + fs.map(function(f, i){ let c = ''; for (let k = 0; k < nc; k++) c += '<w:tc><w:tcPr><w:tcW w:w="' + an + '" w:type="dxa"/>' + (i ? '' : '<w:shd w:val="clear" w:color="auto" w:fill="E7ECF5"/>') + '</w:tcPr>' + _p(f[k] || '', '', !i) + '</w:tc>'; return '<w:tr>' + (i ? '' : '<w:trPr><w:tblHeader/></w:trPr>') + c + '</w:tr>'; }).join('') + '</w:tbl>';
}
function docx(o){
  const cu = [_p(o.titulo || 'Informe', 'Title')]; if (o.fecha) cu.push(_p(o.fecha));
  String(o.texto || '').split('\n').forEach(function(l){ if (!l.trim()) return; cu.push(/^#\s*/.test(l) ? _p(l.replace(/^#+\s*/, ''), 'Heading1') : /^\s*[-•]\s+/.test(l) ? _p('•  ' + l.replace(/^\s*[-•]\s+/, ''), 'Punto') : _p(l)); });
  const fs = filasDe(o.datos); if (fs.length){ cu.push(_p(o.origen || 'Datos', 'Heading1')); cu.push(_tabla(fs)); if (o.resumen) cu.push(_p(''), _p(o.resumen)); }
  const X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', NW = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"', PK = 'http://schemas.openxmlformats.org/package/2006/', OD = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/', CT = 'application/vnd.openxmlformats-officedocument.wordprocessingml.';
  const es = function(id, nom, ppr, rpr){ return '<w:style w:type="paragraph" w:styleId="' + id + '"><w:name w:val="' + nom + '"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr>' + ppr + '</w:pPr><w:rPr>' + rpr + '</w:rPr></w:style>'; };
  return zip([
    ['[Content_Types].xml', X + '<Types xmlns="' + PK + 'content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="' + CT + 'document.main+xml"/><Override PartName="/word/styles.xml" ContentType="' + CT + 'styles+xml"/></Types>'],
    ['_rels/.rels', X + '<Relationships xmlns="' + PK + 'relationships"><Relationship Id="rId1" Type="' + OD + 'officeDocument" Target="word/document.xml"/></Relationships>'],
    ['word/_rels/document.xml.rels', X + '<Relationships xmlns="' + PK + 'relationships"><Relationship Id="rId1" Type="' + OD + 'styles" Target="styles.xml"/></Relationships>'],
    ['word/styles.xml', X + '<w:styles ' + NW + '><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:lang w:val="es-AR"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>'
      + es('Title', 'Title', '<w:spacing w:after="160"/>', '<w:b/><w:sz w:val="40"/>') + es('Heading1', 'heading 1', '<w:keepNext/><w:spacing w:before="280" w:after="100"/><w:outlineLvl w:val="0"/>', '<w:b/><w:sz w:val="28"/>') + es('Punto', 'Punto', '<w:spacing w:after="60"/><w:ind w:left="360" w:hanging="260"/>', '') + '</w:styles>'],
    ['word/document.xml', X + '<w:document ' + NW + '><w:body>' + cu.join('') + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1417" w:right="1417" w:bottom="1417" w:left="1417" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>']
  ]);
}
function archivo(t){ return (String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'informe') + '.docx'; }
return {
  docx: docx, filasDe: filasDe, archivo: archivo,
  crear: function(props, usa){
    props = props || {}; const est = usa && usa.estadistica; let datos = '', origen = '';
    const caja = 'width:100%;box-sizing:border-box;padding:6px 8px;border-radius:6px;border:1px solid rgba(128,128,128,.5);background:transparent;color:inherit;font:inherit;';
    const nodo = document.createElement('div'); nodo.style.cssText = 'flex:1 1 100%;min-width:0;display:flex;flex-direction:column;gap:8px;';
    const ti = document.createElement('input'); ti.type = 'text'; ti.maxLength = 120; ti.value = String(props.titulo || 'Informe'); ti.setAttribute('aria-label', 'título del informe'); ti.setAttribute('data-word', 'titulo'); ti.style.cssText = caja + 'font-weight:600;font-size:16px;';
    const tx = document.createElement('textarea'); tx.rows = 5; tx.placeholder = String(props.placeholder || 'Escribí el texto. Un renglón con «# » adelante es un subtítulo; con «- », un punto.'); tx.setAttribute('aria-label', 'texto del informe'); tx.setAttribute('data-word', 'texto'); tx.style.cssText = caja + 'font-size:14px;line-height:1.45;resize:vertical;';
    const vd = document.createElement('div'); vd.setAttribute('data-word', 'datos'); vd.style.cssText = 'font-size:13px;overflow-x:auto;';
    const bj = document.createElement('button'); bj.type = 'button'; bj.textContent = '⬇ bajar Word'; bj.setAttribute('data-word', 'bajar'); bj.style.cssText = 'cursor:pointer;align-self:flex-start;padding:6px 14px;border-radius:6px;border:1px solid rgba(128,128,128,.6);background:transparent;color:inherit;font:inherit;font-size:14px;';
    const es = document.createElement('div'); es.setAttribute('role', 'status'); es.style.cssText = 'font-size:12px;opacity:.8;min-height:1.2em;';
    [ti, tx, vd, bj, es].forEach(function(x){ nodo.appendChild(x); });
    const resumen = function(){ return datos && est && /[☑☐\d]/.test(datos) ? est.ejecutar(datos) : ''; };
    function pintar(){ vd.innerHTML = ''; const fs = filasDe(datos); if (!fs.length) return; const h = document.createElement('div'); h.style.cssText = 'font-weight:600;margin-bottom:4px;'; h.textContent = (origen || 'Datos') + ' (va como tabla en el Word)'; vd.appendChild(h);
      const t = document.createElement('table'); t.style.cssText = 'border-collapse:collapse;'; fs.slice(0, 8).forEach(function(f, i){ const r = document.createElement('tr'); f.forEach(function(c){ const d = document.createElement(!i && f.length > 1 ? 'th' : 'td'); d.textContent = c; d.style.cssText = 'text-align:left;padding:2px 8px;border:1px solid rgba(128,128,128,.4);'; r.appendChild(d); }); t.appendChild(r); }); vd.appendChild(t);
      if (fs.length > 8){ const m = document.createElement('div'); m.textContent = '… y ' + (fs.length - 8) + ' filas más (en el Word van todas).'; vd.appendChild(m); } const s = resumen(); if (s){ const d = document.createElement('div'); d.style.marginTop = '4px'; d.textContent = s; vd.appendChild(d); } }
    bj.addEventListener('click', function(){ try {
      const b = docx({ titulo: ti.value.trim() || 'Informe', fecha: new Date().toLocaleDateString('es-AR'), texto: tx.value, datos: datos, origen: origen, resumen: resumen() }), nom = archivo(ti.value), a = document.createElement('a'), u = URL.createObjectURL(new Blob([b], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }));
      a.href = u; a.download = nom; a.style.display = 'none'; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(u); a.remove(); }, 4000);
      es.textContent = '📄 Te bajé «' + nom + '» (' + Math.max(1, Math.round(b.length / 1024)) + ' KB). Se abre con Word, LibreOffice o Google Docs.'; } catch(e){ es.textContent = 'No pude armar el Word (' + e.message + '). No te bajo algo a medias.'; } });
    return { nodo: nodo, on: function(){}, poner: function(v, de){ datos = v == null ? '' : String(v); if (de !== undefined) origen = String(de || '').replace(/^[^\wÀ-ÿ¿¡]+/, '').slice(0, 80); pintar(); },
      agregar: function(v){ v = v == null ? '' : String(v).trim(); if (v) tx.value = tx.value ? tx.value.replace(/\n?$/, '\n') + v : v; }, valor: function(){ return tx.value; }, limpiar: function(){ tx.value = ''; datos = ''; pintar(); } };
  }
};
};
if (typeof window !== 'undefined' && typeof window.__atomoNubeLlega === 'function') window.__atomoNubeLlega("word", "1.0", fabrica);
else if (typeof module !== 'undefined' && module.exports) module.exports = fabrica;
})();
