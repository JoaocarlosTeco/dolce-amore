import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { PageIntro } from "@/components/layout/PageIntro";
import { Gallery } from "@/sections/Gallery";
import { Contact } from "@/sections/Contact";

export const metadata: Metadata = {
  title: "Galeria",
  description: "Fotografias do Grupo Dolce Amore em casamentos, cerimônias e celebrações em Aracaju, Sergipe.",
  alternates: { canonical: "/galeria/" },
};

export default async function GaleriaPage() {
  const c = await getContent();
  const provisional = c.gallery.some((g) => g.photo.provisional);
  return (
    <>
      <PageIntro marking="a tempo" meaning="de volta ao andamento" title={<>Instantes <em>em cena</em></>}>
        <p>
          {provisional
            ? "As fotografias oficiais do grupo estão sendo produzidas. Por enquanto, as imagens desta página são provisórias."
            : "Cerimônias, recepções e os bastidores de cada apresentação."}
        </p>
      </PageIntro>
      <Gallery items={c.gallery} headingLevel="page" />
      <Contact contact={c.contact} occasions={c.occasions} />
    </>
  );
}
