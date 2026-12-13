// Gera todos os arquivos finais da marca Grupo Dolce Amore (SVG + PNG transparente).
// Uso: node build.js
const L = require('./lib');
const C = require('./concepts');
const { paper, fs, path } = L;
const Pt = (x, y) => new paper.Point(x, y);

const OUT = path.join(__dirname, '..');
const COR = {
  vinho: '#45121F',     // vinho profundo — cor principal
  bordo: '#7A2335',     // burgundy
  marrom: '#6E4B3A',    // marrom quente
  champanhe: '#E9DAC1',
  marfim: '#F7F1E6',    // ivory
  ouro: '#A88B5A',      // dourado envelhecido — só em detalhes
  preto: '#1B1416',
};

// ---------- peças ----------
const symbolBig = () => C.symbol();
// versão de tamanho pequeno: filetes e serifas reforçados para favicon e avatar
const symbolSmall = () => C.symbol({ thin: 46, st: 40, thick: 128, stem: 84, ball: 44, eWeight: 700, eCond: 0.72 });

function wordmark(align = 'left') {
  const R = L.font('bodoni-moda', 400, 'normal');
  const I = L.font('bodoni-moda', 400, 'italic');
  const G = L.font('cormorant-garamond', 600, 'normal');
  const size = 200;
  const wDolce = L.textWidth(R, 'Dolce', size) + size * 0.24; // espaço entre palavras um pouco mais justo
  const dolce = L.textPath(R, 'Dolce', 0, 0, size);
  const amore = L.textPath(I, 'Amore', wDolce, 0, size);
  const main = L.P(dolce.pathData + ' ' + amore.pathData);
  const mb = main.bounds;
  const gSize = 46, gTrack = 0.46;
  const gw = L.textWidth(G, 'GRUPO', gSize, gTrack);
  let gx = mb.x + 4;
  if (align === 'center') gx = mb.center.x - gw / 2 + (gTrack * gSize) / 2;
  const grupo = L.textPath(G, 'GRUPO', gx, mb.y - 52, gSize, gTrack);
  return { main, grupo };
}

// ---------- montagem ----------
function place(item, x, y, s) { const c = item.clone({ insert: false }); c.scale(s, Pt(0, 0)); c.translate(Pt(x, y)); return c; }
function boundsOf(list) { return list.reduce((b, it) => (b ? b.unite(it.bounds) : it.bounds.clone()), null); }

// layers: [{ item, role }] role ∈ symbol | main | grupo | rule
function layout(kind) {
  const layers = [];
  if (kind === 'monograma') {
    const s = symbolBig(); layers.push({ item: s, role: 'symbol' });
  } else if (kind === 'monograma-pequeno') {
    layers.push({ item: symbolSmall(), role: 'symbol' });
  } else if (kind === 'principal') {
    const w = wordmark('center');
    layers.push({ item: w.grupo, role: 'grupo' }, { item: w.main, role: 'main' });
  } else if (kind === 'horizontal') {
    const w = wordmark('left');
    const wb = boundsOf([w.grupo, w.main]);
    const sym = symbolBig(); const sb = sym.bounds;
    const sh = wb.height * 1.22; const sc = sh / sb.height;
    const symP = place(sym, 0, 0, sc); const spb = symP.bounds;
    symP.translate(Pt(-spb.x, wb.center.y - spb.center.y - wb.height * 0.04));
    const gap = 110;
    const ruleX = symP.bounds.right + gap;
    const rule = new paper.Path.Rectangle({ point: [ruleX, wb.y - 10], size: [3, wb.height + 20], insert: false });
    const dx = ruleX + gap - wb.x;
    w.grupo.translate(Pt(dx, 0)); w.main.translate(Pt(dx, 0));
    layers.push({ item: symP, role: 'symbol' }, { item: rule, role: 'rule' }, { item: w.grupo, role: 'grupo' }, { item: w.main, role: 'main' });
  } else if (kind === 'vertical') {
    const w = wordmark('center');
    const wb = boundsOf([w.grupo, w.main]);
    const sym = symbolBig(); const sb = sym.bounds;
    const sc = (wb.width * 0.52) / sb.width;
    const symP = place(sym, 0, 0, sc); const spb = symP.bounds;
    // centra pelo miolo óptico (o gancho do J pesa à esquerda)
    symP.translate(Pt(wb.center.x - spb.center.x + spb.width * 0.03, wb.y - 120 - spb.bottom));
    layers.push({ item: symP, role: 'symbol' }, { item: w.grupo, role: 'grupo' }, { item: w.main, role: 'main' });
  }
  return layers;
}

const SCHEMES = {
  cor:        { symbol: COR.vinho, main: COR.vinho, grupo: COR.bordo, rule: COR.ouro },
  monocromatica: { symbol: COR.preto, main: COR.preto, grupo: COR.preto, rule: COR.preto },
  'fundo-escuro': { symbol: COR.marfim, main: COR.marfim, grupo: COR.champanhe, rule: COR.ouro },
  branca:     { symbol: '#FFFFFF', main: '#FFFFFF', grupo: '#FFFFFF', rule: '#FFFFFF' },
};

function toSVG(layers, scheme, { pad = 0.04, bg = null, title = 'Grupo Dolce Amore' } = {}) {
  const b = boundsOf(layers.map(l => l.item));
  const p = Math.max(b.width, b.height) * pad;
  const W = b.width + 2 * p, H = b.height + 2 * p;
  const groups = {};
  for (const l of layers) {
    const c = l.item.clone({ insert: false }); c.translate(Pt(-b.x + p, -b.y + p));
    const fill = scheme[l.role];
    (groups[fill] = groups[fill] || []).push(c.pathData);
  }
  const body = Object.entries(groups).map(([fill, ds]) => `<path fill="${fill}" d="${ds.join(' ')}"/>`).join('');
  return { svg: L.svgDoc(W, H, body, { bg, title }), W, H };
}

function write(rel, content) {
  const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, content);
}
function writePNG(rel, svg, width) {
  const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); L.renderPNG(svg, f, width);
}

// ---------- 1–6: logotipos ----------
const PIECES = [
  ['principal', 'logo-principal', 3000],
  ['horizontal', 'logo-horizontal', 3600],
  ['vertical', 'logo-vertical', 2400],
  ['monograma', 'monograma', 2400],
];
const manifest = [];
for (const [kind, name, pngW] of PIECES) {
  const layers = layout(kind);
  for (const [sch, colors] of Object.entries(SCHEMES)) {
    if (sch === 'branca' && kind !== 'monograma') continue; // branca = marca d'água
    const { svg } = toSVG(layers, colors);
    const base = `${name}-${sch}`;
    write(`svg/${base}.svg`, svg);
    writePNG(`png/${base}.png`, svg, pngW);
    manifest.push(base);
  }
}
// versão de assinatura de e-mail (horizontal, larguras prontas)
{
  const { svg } = toSVG(layout('horizontal'), SCHEMES.cor);
  writePNG('png/assinatura-email-600.png', svg, 600);
  writePNG('png/assinatura-email-1200.png', svg, 1200);
}
// monograma de tamanho pequeno (para usos abaixo de ~64 px)
for (const sch of ['cor', 'fundo-escuro', 'monocromatica']) {
  const { svg } = toSVG(layout('monograma-pequeno'), SCHEMES[sch]);
  write(`svg/monograma-pequeno-${sch}.svg`, svg);
  writePNG(`png/monograma-pequeno-${sch}.png`, svg, 512);
}

// ---------- 7: favicon e perfil ----------
function tile(size, { small = false, bg = COR.vinho, fg = COR.marfim, circle = false, fill = 0.58 } = {}) {
  const s = small ? symbolSmall() : symbolBig();
  const b = s.bounds;
  const sc = (size * fill) / Math.max(b.width, b.height);
  const c = s.clone({ insert: false }); c.scale(sc, Pt(0, 0));
  const cb = c.bounds;
  c.translate(Pt(size / 2 - cb.center.x + cb.width * 0.02, size / 2 - cb.center.y));
  const shape = circle ? `<circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="${bg}"/>` : `<rect width="${size}" height="${size}" fill="${bg}"/>`;
  return L.svgDoc(size, size, shape + `<path fill="${fg}" d="${c.pathData}"/>`, { title: 'Grupo Dolce Amore' });
}
const fav = tile(64, { small: true, fill: 0.96 });
write('favicon/favicon.svg', fav);
const icoPNGs = [];
for (const sz of [16, 32, 48]) {
  const f = path.join(OUT, `favicon/favicon-${sz}.png`); fs.mkdirSync(path.dirname(f), { recursive: true });
  L.renderPNG(fav, f, sz); icoPNGs.push([sz, fs.readFileSync(f)]);
}
writePNG('favicon/apple-touch-icon.png', tile(180, { small: true, fill: 0.74 }), 180);
writePNG('favicon/icon-192.png', tile(192, { small: true, fill: 0.74 }), 192);
writePNG('favicon/icon-512.png', tile(512, { fill: 0.66 }), 512);
// .ico com PNGs embutidos
{
  const n = icoPNGs.length; const head = Buffer.alloc(6 + 16 * n);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(n, 4);
  let off = head.length;
  icoPNGs.forEach(([sz, buf], i) => {
    const e = 6 + 16 * i;
    head.writeUInt8(sz, e); head.writeUInt8(sz, e + 1); head.writeUInt8(0, e + 2); head.writeUInt8(0, e + 3);
    head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6); head.writeUInt32LE(buf.length, e + 8); head.writeUInt32LE(off, e + 12);
    off += buf.length;
  });
  write('favicon/favicon.ico', Buffer.concat([head, ...icoPNGs.map(x => x[1])]));
}
// perfil do Instagram (1080, o símbolo cabe no recorte circular)
const ig = tile(1080, { fill: 0.62 });
write('instagram/perfil-instagram.svg', ig);
writePNG('instagram/perfil-instagram.png', ig, 1080);
const igLight = tile(1080, { fill: 0.62, bg: COR.marfim, fg: COR.vinho });
write('instagram/perfil-instagram-claro.svg', igLight);
writePNG('instagram/perfil-instagram-claro.png', igLight, 1080);

// ---------- elemento de apoio: ramo em traço fino ----------
function ramo() {
  const stem = C.curve([[0, 0], [260, -30], [560, -10], [820, -150]]);
  let s = C.sweep(stem, u => 5.5 * (1 - u) + 1.6, 500);
  const leaves = [[0.18, 1, 92], [0.31, -1, 104], [0.47, 1, 96], [0.6, -1, 88], [0.74, 1, 74], [0.86, -1, 58]];
  for (const [t, side, len] of leaves) {
    const off = stem.length * t, p = stem.getPointAt(off), tan = stem.getTangentAt(off), n = stem.getNormalAt(off).multiply(side);
    const dir = tan.multiply(0.78).add(n.multiply(0.62)).normalize();
    const tip = p.add(dir.multiply(len)), mid = p.add(dir.multiply(len * 0.5)), perp = Pt(-dir.y, dir.x).multiply(len * 0.2);
    // folha só em contorno: duas curvas finas, sem preenchimento
    const l1 = new paper.Path({ insert: false }); l1.moveTo(p); l1.quadraticCurveTo(mid.add(perp), tip);
    const l2 = new paper.Path({ insert: false }); l2.moveTo(p); l2.quadraticCurveTo(mid.subtract(perp), tip);
    s = L.unite(s, C.sweep(l1, u => 2.6 * (1 - u) + 1.1, 120), C.sweep(l2, u => 2.6 * (1 - u) + 1.1, 120));
  }
  return s;
}
for (const [sch, fill] of [['cor', COR.ouro], ['fundo-escuro', COR.champanhe], ['monocromatica', COR.preto]]) {
  const { svg } = toSVG([{ item: ramo(), role: 'symbol' }], { symbol: fill });
  write(`svg/ramo-apoio-${sch}.svg`, svg);
  writePNG(`png/ramo-apoio-${sch}.png`, svg, 2400);
}

// ---------- conceitos explorados (registro do processo) ----------
for (const [k, fn] of [['A-classico-editorial', C.conceptA], ['B-organico', C.conceptB], ['C-contemporaneo', C.conceptC], ['D-acorde-jma-trio', () => C.symbol({ e: false })]]) {
  const { svg } = toSVG([{ item: fn(), role: 'symbol' }], { symbol: COR.vinho });
  write(`processo/conceito-${k}.svg`, svg);
  writePNG(`processo/conceito-${k}.png`, svg, 1400);
}

fs.writeFileSync(path.join(OUT, 'cores.json'), JSON.stringify(COR, null, 2));
console.log('ok', manifest.length, 'logotipos');
