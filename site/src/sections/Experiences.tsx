import { Photo } from "@/components/ui/Photo";
import { Marking } from "@/components/ui/Marking";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import type { SiteContent } from "@/content/types";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

type Props = { moments: SiteContent["moments"]; steps: SiteContent["steps"]; occasions: string[] };

export function Experiences({ moments, steps, occasions }: Props) {
  return (
    <section id="experiencias" aria-labelledby="exp-titulo" className="dark-section bg-noite py-28 text-marfim md:py-44">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <SectionHeading
            id="exp-titulo"
            marking="legato"
            meaning="ligado, sem pausa"
            title={<>Cada momento pede <em>a sua</em> música.</>}
            className="md:col-span-7"
          />
          <Reveal delay={0.1} className="text-champanhe/90 md:col-span-4 md:col-start-9">
            <p>A música costura a cerimônia e a festa: uma entrada leva à outra, e o silêncio entre elas também faz parte.</p>
          </Reveal>
        </div>

        <Reveal className="mt-16 border-y border-marfim/15 py-8 md:mt-20 md:py-10">
          <h3 className="sr-only">Ocasiões</h3>
          <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-2 font-display text-[clamp(1.375rem,2.4vw,2.125rem)] leading-snug italic">
            {occasions.map((o, i) => (
              <li key={o} className="flex items-baseline gap-5">
                {i > 0 ? <span aria-hidden className="text-[0.6em] text-ouro not-italic">·</span> : null}
                {o}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-24 space-y-28 md:mt-32 md:space-y-44">
          {moments.map((m, i) => {
            const flip = i % 2 === 1;
            const tall = m.photo.height > m.photo.width;
            return (
              <article key={m.id} className="grid items-center gap-10 md:grid-cols-12 md:gap-6">
                <Reveal className={tall ? (flip ? "md:order-2 md:col-span-5 md:col-start-7" : "md:col-span-5 md:col-start-2") : flip ? "md:order-2 md:col-span-6 md:col-start-7" : "md:col-span-7"}>
                  <Photo
                    media={m.photo}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className={tall ? "aspect-[4/5]" : "aspect-[4/3]"}
                  />
                </Reveal>
                <Reveal delay={0.12} className={flip ? "md:order-1 md:col-span-5" : "md:col-span-4 md:col-start-8 lg:col-start-9"}>
                  <Marking term={m.marking} meaning={m.markingMeaning} className="mb-5" />
                  <h3 className="display-md">{m.title}</h3>
                  <p className="mt-6 max-w-[30rem] text-champanhe/90">{m.text}</p>
                </Reveal>
              </article>
            );
          })}
        </div>

        <div className="mt-32 border-t border-marfim/15 pt-16 md:mt-48 md:pt-20">
          <Reveal>
            <h3 className="max-w-xl text-[clamp(2rem,3.4vw,3rem)]">
              Do primeiro contato <em>ao dia</em>
            </h3>
          </Reveal>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={0.08 * i} className="lg:border-l lg:border-marfim/15 lg:px-8 lg:first:border-l-0 lg:first:pl-0">
                <span aria-hidden className="font-display text-[2.5rem] leading-none text-ouro italic">
                  {ROMAN[i]}
                </span>
                <h4 className="mt-5 text-[1.625rem]">{s.title}</h4>
                <p className="mt-3 text-champanhe/85">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
