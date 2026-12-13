// Gera imagens PROVISÓRIAS (luz desfocada, sem pessoas) em media/provisorias.
// Servem só para o desenvolvimento: o site marca cada uma como provisória.
// Uma foto real com o mesmo nome em media/originais sempre tem prioridade.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const dir = path.resolve(import.meta.dirname, '..', 'media', 'provisorias');
fs.mkdirSync(dir, { recursive: true });

const PALETTES = {
  noite: { bg: ['#2A0B13', '#4A1526'], lights: ['#E9C891', '#F3DDB4', '#C98F5A', '#F7F1E6'] },
  vela: { bg: ['#3A1A12', '#6E4B3A'], lights: ['#F5D9A8', '#FFF1D6', '#D9A066'] },
  tarde: { bg: ['#C9B08C', '#EAD9BD'], lights: ['#FFF8EA', '#F6E7CC', '#FFFFFF'] },
  linho: { bg: ['#E9DAC1', '#F7F1E6'], lights: ['#FFFFFF', '#F3E4C9', '#EBD2AE'] },
  vinho: { bg: ['#45121F', '#7A2335'], lights: ['#E9DAC1', '#F0C9A0', '#FFE7C4'] },
};

const SLOTS = [
  ['hero', 1600, 2000, 'noite', 1],
  ['grupo', 2400, 1350, 'vela', 2],
  ['joao', 1200, 1500, 'vinho', 3],
  ['mariana', 1200, 1500, 'linho', 4],
  ['augusto', 1200, 1500, 'vela', 5],
  ['emerson', 1200, 1500, 'tarde', 20],
  ['cerimonia', 1600, 2000, 'tarde', 6],
  ['momentos', 1600, 1200, 'vinho', 7],
  ['eventos', 1600, 2000, 'noite', 8],
  ['galeria-01', 1600, 2000, 'vela', 9],
  ['galeria-02', 2000, 1333, 'tarde', 10],
  ['galeria-03', 1400, 1400, 'vinho', 11],
  ['galeria-04', 1600, 2133, 'linho', 12],
  ['galeria-05', 2000, 1333, 'noite', 13],
  ['galeria-06', 1400, 1750, 'vela', 14],
  ['galeria-07', 2000, 1250, 'tarde', 15],
  ['galeria-08', 1600, 2000, 'vinho', 16],
  ['video-01', 1920, 1080, 'noite', 17],
  ['video-02', 1280, 720, 'vela', 18],
  ['video-03', 1280, 720, 'vinho', 19],
];

function rng(seed) {
  let s = seed * 9301 + 49297;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}

function bokehSVG(w, h, pal, seed) {
  const r = rng(seed);
  const { bg, lights } = PALETTES[pal];
  let circles = '';
  const n = 26 + Math.floor(r() * 14);
  for (let i = 0; i < n; i++) {
    const big = r() < 0.35;
    const rad = (big ? 0.08 + r() * 0.1 : 0.02 + r() * 0.05) * Math.max(w, h);
    const x = r() * w, y = h * (0.15 + r() * 0.75);
    const c = lights[Math.floor(r() * lights.length)];
    const o = big ? 0.18 + r() * 0.2 : 0.35 + r() * 0.4;
    circles += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rad.toFixed(0)}" fill="${c}" fill-opacity="${o.toFixed(2)}" filter="url(#b${big ? 2 : 1})"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
<defs>
<linearGradient id="g" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></linearGradient>
<filter id="b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${(Math.max(w, h) * 0.006).toFixed(1)}"/></filter>
<filter id="b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${(Math.max(w, h) * 0.03).toFixed(1)}"/></filter>
<radialGradient id="v" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.35"/></radialGradient>
</defs>
<rect width="100%" height="100%" fill="url(#g)"/>${circles}<rect width="100%" height="100%" fill="url(#v)"/></svg>`;
}

async function grain(w, h, seed) {
  const r = rng(seed + 100);
  const buf = Buffer.alloc(w * h);
  for (let i = 0; i < buf.length; i++) buf[i] = 118 + Math.floor((r() - 0.5) * 70);
  return sharp(buf, { raw: { width: w, height: h, channels: 1 } }).png().toBuffer();
}

for (const [slug, w, h, pal, seed] of SLOTS) {
  const base = await sharp(Buffer.from(bokehSVG(w, h, pal, seed))).png().toBuffer();
  const g = await grain(w, h, seed);
  await sharp(base)
    .composite([{ input: g, blend: 'overlay' }])
    .jpeg({ quality: 88 })
    .toFile(path.join(dir, `${slug}.jpg`));
}
console.log('provisórias:', SLOTS.length);
