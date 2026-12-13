import type { Metadata, Viewport } from "next";
import { Ibarra_Real_Nova, Instrument_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { getContent } from "@/lib/content";
import { instagramUrl, siteUrl } from "@/lib/site";
import "./globals.css";

// Títulos em Ibarra Real Nova (serifa clássica, itálico de traço largo); texto corrido em Instrument Sans.
// O logo continua em Bodoni, desenhado em SVG: estas fontes valem só para o texto do site.
const ibarra = Ibarra_Real_Nova({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-ibarra",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContent();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: seo.title, template: "%s | Grupo Dolce Amore" },
    description: seo.description,
    applicationName: "Grupo Dolce Amore",
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "Grupo Dolce Amore",
      title: seo.title,
      description: seo.description,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Monograma JMAE e o nome Grupo Dolce Amore" }],
    },
    twitter: { card: "summary_large_image", images: ["/og.jpg"] },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#2a0b13",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const content = await getContent();
  const { contact, about } = content;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: "Grupo Dolce Amore",
    url: siteUrl,
    image: `${siteUrl}/og.jpg`,
    logo: `${siteUrl}/icon.svg`,
    description: content.seo.description,
    genre: "Música para cerimônias de casamento",
    member: about.members.map((m) => ({ "@type": "Person", name: m.name, ...(m.role ? { jobTitle: m.role } : {}) })),
    address: { "@type": "PostalAddress", addressLocality: contact.city, addressRegion: "SE", addressCountry: "BR" },
    areaServed: { "@type": "City", name: contact.city },
    sameAs: [instagramUrl(contact.instagram)],
  };

  return (
    <html lang="pt-BR" className={`${ibarra.variable} ${instrument.variable}`}>
      <body>
        <MotionProvider>
          <Header />
          <main id="conteudo">{children}</main>
          <Footer contact={contact} />
        </MotionProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
