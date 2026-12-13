import { Plus } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import type { SiteContent } from "@/content/types";

export function Repertoire({ repertoire, asPage }: { repertoire: SiteContent["repertoire"]; asPage?: boolean }) {
  return (
    <section id="repertorio" aria-labelledby="rep-titulo" className="bg-champanhe py-28 md:py-44">
      <div className="shell grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <SectionHeading id="rep-titulo" marking="ad libitum" meaning="à vontade" title="Repertório" level={asPage ? 1 : 2} />
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-[26rem] text-suave">{repertoire.intro}</p>
              <ButtonLink href="/contato/" className="mt-10">Conversar sobre o repertório</ButtonLink>
            </Reveal>
          </div>
        </div>

        <ul className="border-t border-vinho/20 md:col-span-7">
          {repertoire.groups.map((g, i) => (
            <Reveal as="li" key={g.id} delay={0.04 * i} y={16} className="border-b border-vinho/20">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-start gap-6 py-7 [&::-webkit-details-marker]:hidden">
                  <span className="flex-1">
                    <span className="block font-display text-[clamp(1.625rem,2.6vw,2.25rem)] leading-tight">{g.title}</span>
                    <span className="mt-1 block text-suave">{g.description}</span>
                  </span>
                  <span className="mt-2 hidden text-[0.9375rem] text-suave italic sm:block">
                    {g.songs.length ? `${g.songs.length} ${g.songs.length === 1 ? "música" : "músicas"}` : "em preparação"}
                  </span>
                  <Plus aria-hidden strokeWidth={1.25} className="mt-2 size-5 shrink-0 transition-transform duration-500 group-open:rotate-45" />
                </summary>
                <div className="pb-8">
                  {g.songs.length ? (
                    <ol className="columns-1 gap-10 sm:columns-2">
                      {g.songs.map((s) => (
                        <li key={s.title} className="mb-2 break-inside-avoid">
                          <span className="font-display italic">{s.title}</span>
                          {s.artist ? <span className="text-suave"> · {s.artist}</span> : null}
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="max-w-[34rem] text-suave italic">
                      As músicas deste momento ainda estão sendo selecionadas. Na conversa, vocês podem contar quais canções têm a cara de vocês.
                    </p>
                  )}
                </div>
              </details>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
