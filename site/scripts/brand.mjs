// Lê os SVGs oficiais da marca (../marca/svg) e gera:
// - src/components/brand/paths.ts  (desenhos em React, com currentColor)
// - src/app/icon.svg, favicon.ico, apple-icon.png
// - public/og.jpg (imagem de compartilhamento)
// Trocar a marca = substituir os arquivos em ../marca e rodar `npm run brand`.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const marca = path.resolve(root, '..', 'marca');

function read(file) {
  const svg = fs.readFileSync(path.join(marca, file), 'utf8');
  const viewBox = svg.match(/viewBox="([^"]+)"/)[1];
  const paths = [...svg.matchAll(/<path fill="([^"]+)" d="([^"]+)"\/>/g)].map((m) => ({ fill: m[1], d: m[2] }));
  return { viewBox, paths };
}

const mono = read('svg/monograma-jma-cor.svg');
const monoSmall = read('svg/monograma-jma-pequeno-cor.svg');
const wordmark = read('svg/logo-principal-cor.svg'); // [main(vinho), grupo(bordô)] na ordem do arquivo
const ramo = read('svg/ramo-apoio-cor.svg');

const byFill = (art, fill) => art.paths.filter((p) => p.fill === fill).map((p) => p.d).join(' ');
const out = `// Gerado por scripts/brand.mjs a partir de ../marca/svg. Não editar à mão.
export const monogram = { viewBox: ${JSON.stringify(mono.viewBox)}, d: ${JSON.stringify(mono.paths.map((p) => p.d).join(' '))} } as const;
export const monogramSmall = { viewBox: ${JSON.stringify(monoSmall.viewBox)}, d: ${JSON.stringify(monoSmall.paths.map((p) => p.d).join(' '))} } as const;
export const wordmark = { viewBox: ${JSON.stringify(wordmark.viewBox)}, name: ${JSON.stringify(byFill(wordmark, '#45121F'))}, grupo: ${JSON.stringify(byFill(wordmark, '#7A2335'))} } as const;
export const sprig = { viewBox: ${JSON.stringify(ramo.viewBox)}, d: ${JSON.stringify(ramo.paths.map((p) => p.d).join(' '))} } as const;
`;
fs.mkdirSync(path.join(root, 'src/components/brand'), { recursive: true });
fs.writeFileSync(path.join(root, 'src/components/brand/paths.ts'), out);

const app = path.join(root, 'src/app');
fs.copyFileSync(path.join(marca, 'favicon/favicon.svg'), path.join(app, 'icon.svg'));
fs.copyFileSync(path.join(marca, 'favicon/favicon.ico'), path.join(app, 'favicon.ico'));
fs.copyFileSync(path.join(marca, 'favicon/apple-touch-icon.png'), path.join(app, 'apple-icon.png'));

// Imagem de compartilhamento 1200×630: monograma e nome em marfim sobre vinho.
const [vbW, vbH] = mono.viewBox.split(' ').slice(2).map(Number);
const [wW, wH] = wordmark.viewBox.split(' ').slice(2).map(Number);
const mh = 300, mw = (vbW / vbH) * mh;
const ww = 520, wh = (wH / wW) * ww;
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#2A0B13"/>
<svg x="${150}" y="${(630 - mh) / 2}" width="${mw}" height="${mh}" viewBox="${mono.viewBox}"><path fill="#F7F1E6" d="${mono.paths.map((p) => p.d).join(' ')}"/></svg>
<rect x="${150 + mw + 70}" y="200" width="2" height="230" fill="#A88B5A"/>
<svg x="${150 + mw + 140}" y="${(630 - wh) / 2}" width="${ww}" height="${wh}" viewBox="${wordmark.viewBox}"><path fill="#F7F1E6" d="${byFill(wordmark, '#45121F')}"/><path fill="#E9DAC1" d="${byFill(wordmark, '#7A2335')}"/></svg>
</svg>`;
await sharp(Buffer.from(og)).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(root, 'public/og.jpg'));
console.log('marca: ok');
