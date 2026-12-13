// Três conceitos de monograma JMA + o símbolo final (JMAE desde que o Emerson entrou).
const L = require('./lib');
const { paper } = L;
const Pt = (x, y) => new paper.Point(x, y);

// ---------- construção de traços (formas preenchidas, sem stroke) ----------
// Segmento reto com largura w (polígono). cap: 'butt' | 'round'
function seg(a, b, w, cap = 'butt') {
  const A = Pt(...a), B = Pt(...b);
  const n = B.subtract(A).normalize().rotate(90).multiply(w / 2);
  let s = new paper.Path({ segments: [A.add(n), B.add(n), B.subtract(n), A.subtract(n)], closed: true, insert: false });
  if (cap === 'round') {
    s = s.unite(new paper.Path.Circle({ center: A, radius: w / 2, insert: false }), { insert: false });
    s = s.unite(new paper.Path.Circle({ center: B, radius: w / 2, insert: false }), { insert: false });
  }
  return s;
}
// Traço com largura variável ao longo de um caminho suave.
function sweep(pathItem, widthFn, samples = 300) {
  const Lh = pathItem.length, left = [], right = [];
  for (let i = 0; i <= samples; i++) {
    const off = (i / samples) * Lh;
    const pt = pathItem.getPointAt(off), n = pathItem.getNormalAt(off), w = widthFn(i / samples) / 2;
    left.push(pt.add(n.multiply(w))); right.push(pt.subtract(n.multiply(w)));
  }
  const poly = new paper.Path({ segments: left.concat(right.reverse()), closed: true, insert: false });
  poly.simplify(0.08);
  return poly;
}
function curve(pts) { // pts: [p0, c1, c2, p1, c1, c2, p2 ...]
  const p = new paper.Path({ insert: false });
  p.moveTo(Pt(...pts[0]));
  for (let i = 1; i < pts.length; i += 3) p.cubicCurveTo(Pt(...pts[i]), Pt(...pts[i + 1]), Pt(...pts[i + 2]));
  return p;
}
// Serifa Didone: filete fino horizontal com pequena "gota" de transição.
function serif(cx, y, len, t, dir = 1, bracket = 0) {
  // dir=1: serifa na base (sob a linha), dir=-1: no topo
  let s = new paper.Path.Rectangle({ point: [cx - len / 2, dir === 1 ? y - t : y], size: [len, t], insert: false });
  return s;
}
function expand(item, gap) {
  const kids = item.children && item.children.length ? item.children : [item];
  let r = item.clone({ insert: false });
  for (const k of kids) r = r.unite(L.strokeOutline(k, () => gap * 2, 900), { insert: false });
  return r;
}

// ---------- A — Clássico editorial ----------
// Capitulares Didone. O J funde a haste com o M (ligadura) e desce abaixo da linha;
// o A cruza a haste direita do M por cima, com um respiro de entrelaçamento.
function conceptA(o = {}) {
  const F = L.font('bodoni-moda', 500, 'normal');
  let M = L.glyph(F, 'M', 0, 0, 1000);
  const J = L.glyph(F, 'J', o.jx ?? -200, 0, 1000);
  const A = L.glyph(F, 'A', o.ax ?? 560, 0, 1000);
  // a serifa do pé esquerdo do M some dentro do gancho do J
  M = L.sub(M, new paper.Path.Rectangle({ point: [-60, -46], size: [260, 200], insert: false }).translate(new paper.Point(0,-80)));
  const JM = L.unite(M, J);
  // o M passa por cima do A, com respiro
  return L.unite(JM, L.sub(A, expand(JM, 18)));
}

// ---------- B — Orgânico ----------
// Um J cursivo, gestual, que abraça o M e o A; da cauda nasce um caule fino com três folhas.
function conceptB() {
  const Fi = L.font('playfair-display', 400, 'italic');
  let J = L.glyph(Fi, 'J', 0, 0, 1000);
  // tira o travessão do J da Playfair, mantendo só o fuste
  const band = new paper.Path.Rectangle({ point: [-200, -368], size: [1400, 26], insert: false });
  const stemPart = L.inter(L.inter(J, band), new paper.Path({ segments: [[391, -395], [472, -395], [446, -315], [356, -315]], closed: true, insert: false }));
  J = L.unite(L.sub(J, band), stemPart);
  const Fm = L.font('cormorant-garamond', 500, 'italic');
  const s = 0.62;
  const M = L.glyph(Fm, 'M', 380, 60, 1000 * s);
  const A = L.glyph(Fm, 'A', 830, 60, 1000 * s);
  let shape = L.unite(J, M, A);
  const stem = curve([[150, 182], [520, 225], [930, 190], [1150, -40]]);
  shape = L.unite(shape, sweep(stem, t => 8.5 * (1 - t) + 2.4, 400));
  const leaves = [[0.46, -1, 96], [0.64, 1, 84], [0.82, -1, 66]];
  for (const [t, side, len] of leaves) {
    const off = stem.length * t, p = stem.getPointAt(off), tan = stem.getTangentAt(off);
    const n = stem.getNormalAt(off).multiply(side);
    const dir = tan.multiply(0.7).add(n.multiply(0.72)).normalize();
    const tip = p.add(dir.multiply(len)), mid = p.add(dir.multiply(len * 0.48));
    const perp = Pt(-dir.y, dir.x).multiply(len * 0.22);
    const leaf = new paper.Path({ insert: false, closed: true });
    leaf.moveTo(p); leaf.quadraticCurveTo(mid.add(perp), tip); leaf.quadraticCurveTo(mid.subtract(perp), p);
    shape = L.unite(shape, leaf);
  }
  return shape;
}

// ---------- esqueleto comum a C e ao símbolo final ----------
// Uma linha só escreve J-M-A: a haste do J é a 1ª haste do M, e o 2º pico do M é o ápice do A.
const H = 700;
function skeleton(o = {}) {
  const x0 = o.x0 ?? 0, w = o.w ?? 210, v = o.v ?? 0.0, rlx = o.rlx ?? w;
  return {
    hookStart: [x0 - 150, 40],
    stemTop: [x0, -H], stemBot: [x0, 30],
    valley: [x0 + w, -H * v],
    peak: [x0 + 2 * w, -H],
    footR: [x0 + 2 * w + rlx, 0],
    x0, w, v, rlx,
  };
}
function legX(a, b, y) { return a[0] + (b[0] - a[0]) * ((y - a[1]) / (b[1] - a[1])); }

// ---------- C — Contemporâneo minimalista ----------
// Monolinha de pontas arredondadas, um gesto contínuo.
function conceptC() {
  const sw = 26;
  const k = skeleton({ w: 215 });
  let s = seg(k.stemTop, k.stemBot, sw, 'round');
  s = L.unite(s, seg(k.stemTop, k.valley, sw, 'round'), seg(k.valley, k.peak, sw, 'round'), seg(k.peak, k.footR, sw, 'round'));
  const hook = curve([k.stemBot, [k.x0, 170], [k.x0 - 150, 175], k.hookStart]);
  s = L.unite(s, sweep(hook, () => sw, 200), new paper.Path.Circle({ center: Pt(...k.hookStart), radius: sw / 2, insert: false }));
  const yb = -H * 0.34;
  s = L.unite(s, seg([legX(k.valley, k.peak, yb), yb], [legX(k.peak, k.footR, yb), yb], sw * 0.85, 'round'));
  return s;
}

// ---------- Símbolo final: "Acorde" ----------
// O esqueleto de C desenhado com a lógica de contraste Didone de A:
// descendentes para a direita grossos, ascendentes e travessão em filete, serifas finas.
function symbol(o = {}) {
  const T = o.thick ?? 104, S = o.stem ?? 52, t = o.thin ?? 16, st = o.st ?? 14;
  const w = o.w ?? 232, rlx = o.rlx ?? 250, ov = 12; // ov = overshoot do vértice e do ápice
  const sx = 0, vx = w, px = 2 * w, fr = px + rlx;
  const parts = [];
  // haste J/M + gancho do J num só traço: reta que vira curva, afina e termina numa gota
  const jp = new paper.Path({ insert: false });
  jp.moveTo(Pt(sx, -H)); jp.lineTo(Pt(sx, -40));
  jp.cubicCurveTo(Pt(sx, o.hookDepth ?? 190), Pt(sx - 110, 222), Pt(sx - 192, 138));
  const f0 = (H - 40) / jp.length;
  parts.push(sweep(jp, u => { if (u <= f0) return S; const k = Math.max(0, ((u - f0) / (1 - f0) - 0.3) / 0.7); const e = k * k * (3 - 2 * k); return S * (1 - e) + t * 1.4 * e; }, 900));
  parts.push(new paper.Path.Circle({ center: Pt(sx - 196, 130), radius: o.ball ?? 33, insert: false }));
  // diagonal grossa do M: do alto da haste ao vértice, que fura levemente a linha de base
  parts.push(new paper.Path({ segments: [[sx - S / 2, -H], [sx - S / 2 + T * 1.18, -H], [vx + t * 0.5, ov], [vx - t * 0.4, ov]], closed: true, insert: false }));
  // subida em filete do vértice ao ápice: é o M e já é a perna esquerda do A
  parts.push(new paper.Path({ segments: [[vx - t * 0.4, ov], [vx + t * 0.6, ov], [px + t * 0.5, -H - ov], [px - t * 0.5, -H - ov]], closed: true, insert: false }));
  // perna direita do A, grossa, saindo do ápice em ponta
  parts.push(new paper.Path({ segments: [[px - t * 0.5, -H - ov], [px + t * 1.3, -H - ov], [fr + T * 0.55, 0], [fr - T * 0.6, 0]], closed: true, insert: false }));
  // travessão do A em filete
  const yb = -H * (o.bar ?? 0.31);
  const lx = legX([vx, ov], [px, -H - ov], yb), rx = legX([px, -H - ov], [fr - T * 0.6, 0], yb);
  parts.push(seg([lx - 1, yb], [rx + 4, yb], t * 0.95));
  // serifas em filete: topo da haste e pé do A
  parts.push(new paper.Path.Rectangle({ point: [sx - S / 2 - (o.serifL ?? 54), -H], size: [S + (o.serifL ?? 54) + 2, st], insert: false }));
  const footL = fr - T * 0.6 - 48;
  if (o.e === false) {
    parts.push(new paper.Path.Rectangle({ point: [footL, -st], size: [T * 1.15 + 96, st], insert: false }));
    return L.unite(...parts);
  }
  // E do Emerson: o E da Bodoni Moda (a mesma fonte do nome), estreitado para o ritmo do símbolo.
  // A serifa do pé do A segue reta e encosta na base do E: a linha de base vira uma só.
  const footR = footL + T * 1.15 + 96;
  const f = L.font('bodoni-moda', o.eWeight ?? 400, 'normal');
  const e = L.textPath(f, 'E', 0, 0, 1000);
  const eb = e.bounds, s = H / eb.height;
  e.scale(s * (o.eCond ?? 0.66), s, Pt(0, 0));
  const nb = e.bounds;
  e.translate(Pt(footR - 6 - nb.x, -nb.bottom));
  // espessura da serifa de baixo do E, medida na ponta esquerda, para o pé do A ter a mesma
  const probe = new paper.Path.Line({ from: [e.bounds.x + 4, -H * 0.3], to: [e.bounds.x + 4, 10], insert: false });
  const ys = e.getIntersections(probe).map(i => i.point.y);
  const baseT = ys.length ? -Math.min(...ys) : st;
  parts.push(new paper.Path.Rectangle({ point: [footL, -baseT], size: [e.bounds.x + 8 - footL, baseT], insert: false }));
  parts.push(e);
  return L.unite(...parts);
}

module.exports = { conceptA, conceptB, conceptC, symbol, seg, sweep, curve, expand };

if (require.main === module) {
  const items = process.argv[2]==="v" ? [symbol(), symbol({stem:64}), symbol({stem:52, thick:104}), symbol({thick:84, stem:84, thin:13})] : [conceptA(), conceptB(), conceptC(), symbol()];
  let body = '';
  items.forEach((it, i) => {
    const b = it.bounds, s = 740 / Math.max(b.width, b.height);
    const t = it.clone({ insert: false });
    t.translate(Pt(-b.center.x, -b.center.y)); t.scale(s, Pt(0, 0)); t.translate(Pt(500 + i * 1000, 500));
    body += `<rect x="${i * 1000 + 10}" y="10" width="980" height="980" fill="none" stroke="#d9cbb5"/>`;
    body += `<path d="${t.pathData}" fill="#4a1526"/>`;
  });
  L.renderPNG(L.svgDoc(4000, 1000, body, { bg: '#f6f0e4' }), '../../_rascunho/conceitos.png', 2800);
  console.log('ok');
}
