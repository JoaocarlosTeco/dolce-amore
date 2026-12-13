import { basePath } from "@/lib/site";
import manifest from "./media.json";
import type { Media } from "./types";

type Entry = { width: number; height: number; widths: number[]; blur: string; provisional: boolean };
const entries = manifest as Record<string, Entry>;

/**
 * Resolve uma imagem local pelo nome do arquivo (sem extensão) em media/originais
 * ou media/provisorias. Ver scripts/media.mjs.
 */
export function localImage(slug: string, alt: string, brief?: string): Media {
  const e = entries[slug];
  if (!e) throw new Error(`Imagem "${slug}" não encontrada. Rode "npm run media".`);
  const set = (ext: string) => e.widths.map((w) => `${basePath}/media/${slug}-${w}.${ext} ${w}w`).join(", ");
  const largest = e.widths[e.widths.length - 1];
  return {
    src: `${basePath}/media/${slug}-${largest}.webp`,
    width: e.width,
    height: e.height,
    alt: e.provisional ? `Imagem provisória: ${brief ?? alt}` : alt,
    blur: e.blur,
    sources: [
      { type: "image/avif", srcSet: set("avif") },
      { type: "image/webp", srcSet: set("webp") },
    ],
    provisional: e.provisional,
    brief,
  };
}
