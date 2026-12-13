// Ferramentas comuns: fontes -> contornos, operações booleanas (paper.js) e render PNG (resvg).
const fs = require('fs');
const path = require('path');
const opentype = require('opentype.js');
const paper = require('paper');
const { Resvg } = require('@resvg/resvg-js');

paper.setup(new paper.Size(4000, 4000));

const FS = path.join(__dirname, 'node_modules', '@fontsource');
const fontCache = {};
function font(family, weight = 400, style = 'normal') {
  const key = `${family}-${weight}-${style}`;
  if (!fontCache[key]) {
    const file = path.join(FS, family, 'files', `${family}-latin-${weight}-${style}.woff`);
    const buf = fs.readFileSync(file);
    fontCache[key] = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
  }
  return fontCache[key];
}

// Texto -> paper.CompoundPath. x,y = baseline. tracking em unidades do tamanho (em).
function textPath(f, text, x, y, size, tracking = 0, kern = true) {
  const parts = [];
  let cx = x;
  const glyphs = f.stringToGlyphs(text);
  const scale = size / f.unitsPerEm;
  glyphs.forEach((g, i) => {
    const p = g.getPath(cx, y, size);
    const d = p.toPathData(3);
    if (d) parts.push(d);
    let adv = g.advanceWidth * scale;
    if (kern && i < glyphs.length - 1) adv += f.getKerningValue(g, glyphs[i + 1]) * scale;
    cx += adv + tracking * size;
  });
  const cp = new paper.CompoundPath(parts.join(' '));
  cp.remove();
  return cp;
}
function textWidth(f, text, size, tracking = 0) {
  const glyphs = f.stringToGlyphs(text);
  const scale = size / f.unitsPerEm;
  let w = 0;
  glyphs.forEach((g, i) => {
    w += g.advanceWidth * scale;
    if (i < glyphs.length - 1) w += f.getKerningValue(g, glyphs[i + 1]) * scale + tracking * size;
  });
  return w;
}
function glyph(f, ch, x, y, size) {
  return textPath(f, ch, x, y, size);
}

function P(d) { const p = new paper.CompoundPath(d); p.remove(); return p; }
function unite(...items) {
  let r = items[0];
  for (let i = 1; i < items.length; i++) { r = r.unite(items[i], { insert: false }); }
  return r;
}
function sub(a, b) { return a.subtract(b, { insert: false }); }
function inter(a, b) { return a.intersect(b, { insert: false }); }
function d(item) { return item.pathData; }

// Contorno de um traço (stroke) como forma preenchida: aproxima "outline stroke".
// Faz amostragem do caminho e constrói um polígono com largura variável w(t).
function strokeOutline(pathItem, widthFn, samples = 400) {
  const L = pathItem.length;
  const left = [], right = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const off = Math.min(L, t * L);
    const pt = pathItem.getPointAt(off);
    const n = pathItem.getNormalAt(off);
    const w = widthFn(t) / 2;
    left.push(pt.add(n.multiply(w)));
    right.push(pt.subtract(n.multiply(w)));
  }
  const poly = new paper.Path({ segments: left.concat(right.reverse()), closed: true, insert: false });
  poly.simplify(0.15);
  return poly;
}

function svgDoc(w, h, body, { bg = null, title = '' } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt(w)} ${fmt(h)}" width="${fmt(w)}" height="${fmt(h)}">` +
    (title ? `<title>${title}</title>` : '') +
    (bg ? `<rect width="100%" height="100%" fill="${bg}"/>` : '') + body + `</svg>`;
}
function fmt(n) { return Math.round(n * 100) / 100; }

function renderPNG(svg, outFile, width) {
  const r = new Resvg(svg, { fitTo: { mode: 'width', value: width }, background: 'rgba(0,0,0,0)' });
  fs.writeFileSync(outFile, r.render().asPng());
}

// Enquadra um item: devolve transform para caber em caixa com margem.
function bounds(items) {
  let b = null;
  for (const it of items) { b = b ? b.unite(it.bounds) : it.bounds.clone(); }
  return b;
}

module.exports = { paper, font, textPath, textWidth, glyph, P, unite, sub, inter, d, strokeOutline, svgDoc, renderPNG, bounds, fmt, fs, path };
