// No Windows, o `next build` com output "export" grava os arquivos de pré-busca
// em subpastas (__next.rota/__PAGE__.txt) em vez de __next.rota.__PAGE__.txt,
// porque monta o nome com "\" em vez de "/". O navegador pede o nome com ponto.
// Este passo corrige os nomes; no Linux (build do Cloudflare) não encontra nada.
import fs from 'node:fs';
import path from 'node:path';

const out = path.resolve(import.meta.dirname, '..', 'out');
let fixed = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('__next.')) flatten(full, entry.name, dir);
    else walk(full);
  }
}

function flatten(folder, prefix, parent) {
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    const full = path.join(folder, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) flatten(full, name, parent);
    else {
      fs.renameSync(full, path.join(parent, name));
      fixed++;
    }
  }
  fs.rmSync(folder, { recursive: true, force: true });
}

if (fs.existsSync(out)) walk(out);
if (fixed) console.log(`export: ${fixed} arquivos de pré-busca renomeados`);
