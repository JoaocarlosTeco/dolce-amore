// Otimiza as imagens do site em AVIF e WebP, em várias larguras, e gera o manifesto.
//   media/originais/<nome>.jpg|png|webp   fotos reais (têm prioridade)
//   media/provisorias/<nome>.jpg          provisórias de desenvolvimento
// Saída: public/media/<nome>-<largura>.avif|webp e src/content/media.json
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const SRC = [
  ['originais', false],
  ['provisorias', true],
];
const OUT = path.join(root, 'public/media');
const WIDTHS = [480, 800, 1200, 1600, 2400];
fs.mkdirSync(OUT, { recursive: true });

const prev = fs.existsSync(path.join(root, 'src/content/media.json'))
  ? JSON.parse(fs.readFileSync(path.join(root, 'src/content/media.json'), 'utf8'))
  : {};
const manifest = {};

for (const [folder, provisional] of SRC) {
  const dir = path.join(root, 'media', folder);
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir)) {
    if (!/\.(jpe?g|png|webp|avif|tiff?)$/i.test(file)) continue;
    const slug = file.replace(/\.[^.]+$/, '').toLowerCase();
    if (manifest[slug]) continue; // a foto real já ocupou este nome
    const input = path.join(dir, file);
    const stat = fs.statSync(input);
    const img = sharp(input).rotate();
    const { width, height } = await img.metadata();
    const widths = WIDTHS.filter((w) => w < width).concat(width > 2400 ? [] : [width]).filter((w, i, a) => a.indexOf(w) === i);
    const key = `${stat.size}-${stat.mtimeMs}`;
    const cached = prev[slug]?.key === key && widths.every((w) => fs.existsSync(path.join(OUT, `${slug}-${w}.avif`)));
    if (!cached) {
      for (const w of widths) {
        const resized = sharp(input).rotate().resize({ width: w, withoutEnlargement: true });
        await resized.clone().avif({ quality: 52, effort: 4 }).toFile(path.join(OUT, `${slug}-${w}.avif`));
        await resized.clone().webp({ quality: 78 }).toFile(path.join(OUT, `${slug}-${w}.webp`));
      }
    }
    const blur = cached
      ? prev[slug].blur
      : 'data:image/webp;base64,' + (await sharp(input).rotate().resize(16).webp({ quality: 40 }).toBuffer()).toString('base64');
    const h = Math.round((height / width) * Math.min(width, 2400));
    manifest[slug] = { width: Math.min(width, 2400), height: h, widths, blur, provisional, key };
  }
}

fs.writeFileSync(path.join(root, 'src/content/media.json'), JSON.stringify(manifest, null, 1));
console.log('mídia:', Object.keys(manifest).length, 'imagens');
