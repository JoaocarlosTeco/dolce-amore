// Leitura do Sanity no build, pela API pública (CDN) de um dataset público.
// Não usa token: nada de credencial chega ao navegador nem ao repositório.
// Cada campo vazio no Sanity cai no conteúdo local, então dá para migrar aos poucos.
import type { Media, SiteContent } from "@/content/types";

const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET ?? "production";
const apiVersion = "2025-01-01";

export const sanityEnabled = Boolean(projectId);

type SanityImage = {
  alt?: string;
  url: string;
  width: number;
  height: number;
  lqip?: string;
} | null;

const IMAGE_FIELDS = `alt, "url": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height, "lqip": asset->metadata.lqip`;
const image = (field: string) => `${field}{ ${IMAGE_FIELDS} }`;

const QUERY = `{
  "settings": *[_type == "siteSettings"][0]{ seoTitle, seoDescription, instagram, whatsapp, email, city, state, occasions },
  "home": *[_type == "home"][0]{
    tagline, intro, ${image("heroImage")}, "heroVideoMp4": heroVideoMp4.asset->url, statement,
    aboutTitle, aboutParagraphs, aboutProvisional, ${image("groupPhoto")},
    steps[]{ title, text }, repertoireIntro
  },
  "members": *[_type == "member"] | order(order asc){ "id": slug.current, name, initial, role, bio, ${image("photo")} },
  "moments": *[_type == "moment"] | order(order asc){ "id": slug.current, title, marking, markingMeaning, text, ${image("photo")} },
  "gallery": *[_type == "gallery"][0].images[]{ caption, ${IMAGE_FIELDS} },
  "videos": *[_type == "video"] | order(order asc){ "id": _id, title, youtubeUrl, ${image("thumbnail")} },
  "repertoire": *[_type == "repertoireGroup"] | order(order asc){ "id": slug.current, title, description, "songs": coalesce(songs[]{ title, artist }, []) },
  "testimonials": *[_type == "testimonial" && published == true] | order(date desc){ quote, names, occasion, date }
}`;

const WIDTHS = [480, 800, 1200, 1600, 2400];

function toMedia(img: SanityImage, fallback: Media): Media {
  if (!img?.url) return fallback;
  const widths = WIDTHS.filter((w) => w < img.width).concat(Math.min(img.width, 2400));
  const url = (w: number) => `${img.url}?w=${w}&fm=webp&q=78&fit=max`;
  return {
    src: url(widths[widths.length - 1]),
    width: Math.min(img.width, 2400),
    height: Math.round((img.height / img.width) * Math.min(img.width, 2400)),
    alt: img.alt ?? fallback.alt.replace(/^Imagem provisória: /, ""),
    blur: img.lqip,
    sources: [{ type: "image/webp", srcSet: widths.map((w) => `${url(w)} ${w}w`).join(", ") }],
  };
}

function youtubeId(url?: string | null): string | null {
  if (!url) return null;
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}

const pick = <T,>(value: T | null | undefined, fallback: T): T =>
  value === null || value === undefined || (Array.isArray(value) && value.length === 0) ? fallback : value;

// Formato devolvido pela consulta acima.
type Raw = {
  settings?: { seoTitle?: string; seoDescription?: string; instagram?: string; whatsapp?: string; email?: string; city?: string; state?: string; occasions?: string[] } | null;
  home?: {
    tagline?: string; intro?: string; heroImage?: SanityImage; heroVideoMp4?: string; statement?: string;
    aboutTitle?: string; aboutParagraphs?: string[]; aboutProvisional?: boolean; groupPhoto?: SanityImage;
    steps?: { title: string; text: string }[]; repertoireIntro?: string;
  } | null;
  members?: { id: string; name: string; initial?: string; role?: string; bio?: string; photo?: SanityImage }[];
  moments?: { id: string; title: string; marking?: string; markingMeaning?: string; text: string; photo?: SanityImage }[];
  gallery?: ({ caption?: string } & NonNullable<SanityImage>)[] | null;
  videos?: { id: string; title: string; youtubeUrl?: string; thumbnail?: SanityImage }[];
  repertoire?: { id: string; title: string; description?: string; songs: { title: string; artist?: string }[] }[];
  testimonials?: { quote: string; names: string; occasion?: string; date?: string }[];
};

export async function fetchSanityContent(local: SiteContent): Promise<SiteContent> {
  const url = `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(QUERY)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Sanity respondeu ${res.status}: ${await res.text()}`);
  const { result: r } = (await res.json()) as { result: Raw };
  const s = r.settings ?? {};
  const h = r.home ?? {};
  const fallbackPhoto = local.gallery[0].photo;

  return {
    hero: {
      tagline: pick(h.tagline, local.hero.tagline),
      intro: pick(h.intro, local.hero.intro),
      media: toMedia(h.heroImage ?? null, local.hero.media),
      video: h.heroVideoMp4 ? { mp4: h.heroVideoMp4 } : local.hero.video,
    },
    statement: pick(h.statement, local.statement),
    about: {
      title: pick(h.aboutTitle, local.about.title),
      paragraphs: pick(h.aboutParagraphs, local.about.paragraphs),
      provisional: h.aboutParagraphs?.length ? Boolean(h.aboutProvisional) : local.about.provisional,
      group: toMedia(h.groupPhoto ?? null, local.about.group),
      members: r.members?.length
        ? r.members.map((m, i) => {
            const base = local.about.members.find((l) => l.id === m.id) ?? local.about.members[i % local.about.members.length];
            return { id: m.id ?? base.id, name: m.name, initial: m.initial ?? m.name[0], role: m.role ?? null, bio: m.bio ?? null, photo: toMedia(m.photo ?? null, base.photo) };
          })
        : local.about.members,
    },
    occasions: pick(s.occasions, local.occasions),
    moments: r.moments?.length
      ? r.moments.map((m, i) => {
          const base = local.moments[i % local.moments.length];
          return { id: m.id ?? base.id, title: m.title, marking: m.marking ?? base.marking, markingMeaning: m.markingMeaning ?? base.markingMeaning, text: m.text, photo: toMedia(m.photo ?? null, base.photo) };
        })
      : local.moments,
    steps: pick(h.steps, local.steps),
    gallery: r.gallery?.length
      ? r.gallery.map((g) => ({ caption: g.caption, photo: toMedia(g, fallbackPhoto) }))
      : local.gallery,
    videos: r.videos?.length
      ? r.videos.map((v, i) => ({ id: v.id, title: v.title, youtubeId: youtubeId(v.youtubeUrl), thumbnail: toMedia(v.thumbnail ?? null, local.videos[i % local.videos.length].thumbnail) }))
      : local.videos,
    repertoire: {
      intro: pick(h.repertoireIntro, local.repertoire.intro),
      groups: r.repertoire?.length
        ? r.repertoire.map((g) => ({ id: g.id, title: g.title, description: g.description ?? "", songs: g.songs }))
        : local.repertoire.groups,
    },
    testimonials: r.testimonials ?? [],
    contact: {
      instagram: pick(s.instagram, local.contact.instagram).replace(/^@/, ""),
      whatsapp: s.whatsapp ? s.whatsapp.replace(/\D/g, "") : local.contact.whatsapp,
      email: s.email ?? local.contact.email,
      city: pick(s.city, local.contact.city),
      state: pick(s.state, local.contact.state),
    },
    seo: {
      title: pick(s.seoTitle, local.seo.title),
      description: pick(s.seoDescription, local.seo.description),
    },
  };
}
