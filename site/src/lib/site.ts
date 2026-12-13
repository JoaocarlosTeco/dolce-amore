// Endereço público do site. Defina NEXT_PUBLIC_SITE_URL no Cloudflare quando o domínio existir.
/** Prefixo do site quando ele não fica na raiz do domínio (GitHub Pages de projeto). */
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://grupodolceamore.pages.dev").replace(/\/$/, "");

export const nav = [
  { href: "/#grupo", label: "O grupo" },
  { href: "/#experiencias", label: "Experiências" },
  { href: "/galeria/", label: "Galeria" },
  { href: "/#videos", label: "Vídeos" },
  { href: "/repertorio/", label: "Repertório" },
  { href: "/contato/", label: "Contato" },
] as const;

export const instagramUrl = (handle: string) => `https://www.instagram.com/${handle}/`;
export const instagramDm = (handle: string) => `https://ig.me/m/${handle}`;
export const whatsappUrl = (number: string, text?: string) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
