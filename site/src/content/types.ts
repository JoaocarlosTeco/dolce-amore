// Modelo de conteúdo do site. O conteúdo local (local.ts) e o Sanity
// (lib/sanity.ts) entregam exatamente este formato para as seções.

export type ImageSource = { type: "image/avif" | "image/webp"; srcSet: string };

export type Media = {
  src: string;
  width: number;
  height: number;
  alt: string;
  blur?: string;
  sources: ImageSource[];
  /** Imagem de desenvolvimento: o site mostra o selo "provisória". */
  provisional?: boolean;
  /** O que a foto real deve mostrar, para quem for substituir. */
  brief?: string;
};

export type Member = {
  id: "joao" | "mariana" | "augusto" | "emerson" | (string & {});
  name: string;
  initial: string;
  role: string | null;
  bio: string | null;
  photo: Media;
};

export type Moment = {
  id: string;
  title: string;
  marking: string;
  markingMeaning: string;
  text: string;
  photo: Media;
};

export type Step = { title: string; text: string };

export type GalleryItem = { photo: Media; caption?: string };

export type Video = {
  id: string;
  title: string;
  /** null = vídeo ainda não publicado: o espaço aparece como "em breve". */
  youtubeId: string | null;
  thumbnail: Media;
};

export type Song = { title: string; artist?: string };

export type RepertoireGroup = {
  id: string;
  title: string;
  description: string;
  songs: Song[];
};

export type Testimonial = {
  quote: string;
  names: string;
  occasion?: string;
  date?: string;
};

export type Contact = {
  instagram: string;
  /** Somente dígitos com DDI e DDD, ex.: 5579999999999. null até o número oficial existir. */
  whatsapp: string | null;
  email: string | null;
  city: string;
  state: string;
};

export type Seo = {
  title: string;
  description: string;
};

export type SiteContent = {
  hero: {
    tagline: string;
    intro: string;
    media: Media;
    /** Vídeo curto (mp4/webm, sem som) que substitui a foto quando existir. */
    video: { mp4?: string; webm?: string } | null;
  };
  statement: string;
  about: {
    title: string;
    paragraphs: string[];
    provisional: boolean;
    group: Media;
    members: Member[];
  };
  /** Tipos de evento atendidos: aparecem nas experiências, no formulário e no SEO. */
  occasions: string[];
  moments: Moment[];
  steps: Step[];
  gallery: GalleryItem[];
  videos: Video[];
  repertoire: { intro: string; groups: RepertoireGroup[] };
  testimonials: Testimonial[];
  contact: Contact;
  seo: Seo;
};
