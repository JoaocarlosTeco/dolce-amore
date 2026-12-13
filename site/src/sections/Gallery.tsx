import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { GalleryItem } from "@/content/types";
import { GalleryGrid } from "./GalleryGrid";

type Props = { items: GalleryItem[]; limit?: number; headingLevel?: "page" | "section" };

export function Gallery({ items, limit, headingLevel = "section" }: Props) {
  const shown = limit ? items.slice(0, limit) : items;
  return (
    <section id="galeria" aria-labelledby="galeria-titulo" className="bg-marfim py-28 md:py-44">
      <div className="shell">
        {headingLevel === "section" ? (
          <div className="mb-16 flex flex-wrap items-end justify-between gap-8 md:mb-24">
            <SectionHeading id="galeria-titulo" marking="a tempo" meaning="de volta ao andamento" title={<>Instantes</>} />
            {limit && items.length > limit ? (
              <Link href="/galeria/" className="ink-link text-[1.125rem]">Ver a galeria completa</Link>
            ) : null}
          </div>
        ) : (
          <h2 id="galeria-titulo" className="sr-only">Fotografias</h2>
        )}
        <GalleryGrid items={shown} />
      </div>
    </section>
  );
}
