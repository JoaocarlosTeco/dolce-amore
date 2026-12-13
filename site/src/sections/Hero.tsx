import Link from "next/link";
import { Play } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Marking } from "@/components/ui/Marking";
import { Sprig } from "@/components/brand/Sprig";
import { Reveal } from "@/components/motion/Reveal";
import type { SiteContent } from "@/content/types";
import { HeroMedia } from "./HeroMedia";
import { HeroTitle } from "./HeroTitle";

type Props = { hero: SiteContent["hero"]; contact: SiteContent["contact"]; occasions: string[] };

export function Hero({ hero, contact, occasions }: Props) {
  return (
    <section aria-label="Abertura" className="dark-section relative isolate min-h-[100svh] overflow-hidden bg-noite text-marfim">
      {/* foto: à direita no desktop, em cima no celular */}
      <div className="absolute inset-x-0 top-0 h-[64svh] lg:inset-y-0 lg:right-0 lg:left-auto lg:h-auto lg:w-[60%]">
        <HeroMedia media={hero.media} video={hero.video} />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(42,11,19,0.35)_0%,rgba(42,11,19,0)_30%,rgba(42,11,19,0.15)_60%,#2a0b13_100%)] lg:bg-[linear-gradient(to_right,#2a0b13_0%,rgba(42,11,19,0.55)_22%,rgba(42,11,19,0)_55%),linear-gradient(to_top,rgba(42,11,19,0.6)_0%,rgba(42,11,19,0)_35%)]" />
      </div>

      <Sprig className="pointer-events-none absolute -bottom-10 -left-24 w-[min(46rem,120vw)] -rotate-6 text-champanhe opacity-[0.10]" />

      <div className="shell relative flex min-h-[100svh] flex-col justify-end pt-[38svh] pb-10 lg:justify-between lg:pt-28 lg:pb-10">
        <div className="lg:mt-[2vh]">
          <HeroTitle />
        </div>

        <div className="mt-10 grid gap-10 lg:mt-0 lg:grid-cols-12 lg:items-end">
          <Reveal delay={0.7} className="max-w-[31rem] lg:col-span-5">
            <Marking term="dolce" meaning="com doçura" className="mb-5" />
            <p className="font-display text-[clamp(1.5rem,2.2vw,1.875rem)] leading-[1.25]">{hero.tagline}</p>
            <p className="mt-4 text-champanhe/90">{hero.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
              <ButtonLink href="/contato/" tone="light">Solicitar orçamento</ButtonLink>
              <Link href="/#videos" className="group inline-flex min-h-11 items-center gap-3 text-[1.0625rem]">
                <span className="grid size-10 place-items-center rounded-full border border-marfim/50 transition-colors duration-500 group-hover:bg-marfim group-hover:text-noite">
                  <Play aria-hidden strokeWidth={1.25} className="ml-0.5 size-3.5" />
                </span>
                <span className="ink-link">Ver e ouvir o grupo</span>
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.9} className="hidden items-end justify-end gap-6 text-[0.9375rem] text-champanhe/80 lg:col-span-7 lg:flex">
            <span>
              {contact.city}, {contact.state}
            </span>
            <span aria-hidden className="h-px w-16 bg-champanhe/40" />
            <span>{occasions.slice(0, 3).join(" · ")}</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
