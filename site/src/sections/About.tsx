import { Photo } from "@/components/ui/Photo";
import { ProvisionalTag } from "@/components/ui/ProvisionalTag";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import type { SiteContent } from "@/content/types";

// desalinho proposital: cada retrato começa numa altura diferente
const offsets = ["", "md:mt-28 lg:mt-36", "lg:mt-12", "md:mt-28 lg:mt-24"];

export function About({ about }: { about: SiteContent["about"] }) {
  return (
    <section id="grupo" aria-labelledby="grupo-titulo" className="relative bg-marfim pb-28 md:pb-44">
      <div className="shell grid gap-12 md:grid-cols-12 md:items-end">
        <SectionHeading
          id="grupo-titulo"
          marking="con amore"
          meaning="com amor"
          title={about.title}
          className="md:col-span-6"
        />
        <Reveal delay={0.1} className="space-y-5 text-suave md:col-span-5 md:col-start-8">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-[1.375rem] leading-normal text-tinta" : undefined}>
              {p}
            </p>
          ))}
          {about.provisional ? <ProvisionalTag className="text-bordo">texto provisório</ProvisionalTag> : null}
        </Reveal>
      </div>

      <Reveal className="mt-20 md:mt-28 md:pr-[16%]">
        <Photo media={about.group} sizes="(min-width: 768px) 84vw, 100vw" className="aspect-[4/3] md:aspect-[16/8]" />
      </Reveal>

      <div className="shell mt-24 md:mt-36">
        <ul className="grid gap-20 md:grid-cols-2 md:gap-x-[clamp(2rem,5vw,4rem)] md:gap-y-12 lg:grid-cols-4 lg:gap-x-[clamp(1.25rem,2.2vw,2.5rem)]">
          {about.members.map((m, i) => (
            <Reveal as="li" key={m.id} delay={0.08 * i} className={`relative ${offsets[i % offsets.length]}`}>
              <span
                aria-hidden
                className="pointer-events-none absolute -top-[0.42em] -left-[0.08em] z-0 font-display text-[clamp(9rem,22vw,13rem)] lg:text-[clamp(8rem,11vw,12rem)] leading-none text-champanhe italic select-none"
              >
                {m.initial}
              </span>
              <div className="relative z-10 pt-16 pl-10 md:pt-20 md:pl-14 lg:pl-10">
                <Photo media={m.photo} sizes="(min-width: 1024px) 22vw, (min-width: 768px) 44vw, 90vw" className="aspect-[4/5]" />
                <h3 className="mt-6 text-[clamp(2.25rem,2.8vw,2.75rem)]">{m.name}</h3>
                {m.role ? (
                  <p className="mt-1 text-suave">{m.role}</p>
                ) : (
                  <p className="mt-2 flex flex-wrap items-center gap-3 text-suave">
                    Voz e instrumento a confirmar <ProvisionalTag className="text-bordo" />
                  </p>
                )}
                {m.bio ? <p className="mt-4 max-w-[28rem]">{m.bio}</p> : null}
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
