import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import type { Testimonial } from "@/content/types";

/**
 * Só aparece com depoimentos reais cadastrados. Em desenvolvimento, mostra
 * onde a seção vai entrar, para não esquecerem dela.
 */
export function Testimonials({ items }: { items: Testimonial[] }) {
  if (items.length === 0) {
    if (process.env.NODE_ENV === "production") return null;
    return (
      <section aria-label="Depoimentos (aviso de desenvolvimento)" className="bg-marfim py-16">
        <div className="shell">
          <p className="border border-dashed border-vinho/30 p-8 text-center text-suave italic">
            Seção de depoimentos: aparece no site publicado assim que o primeiro depoimento real for cadastrado.
          </p>
        </div>
      </section>
    );
  }
  return (
    <section id="depoimentos" aria-labelledby="dep-titulo" className="bg-marfim py-28 md:py-44">
      <div className="shell">
        <SectionHeading id="dep-titulo" marking="eco" meaning="o que fica depois" title={<>Nas palavras <em>de quem viveu</em></>} />
        <ul className="mt-16 grid gap-16 md:mt-24 md:grid-cols-2 md:gap-x-20">
          {items.map((t, i) => (
            <Reveal as="li" key={i} delay={0.08 * (i % 2)} className={i % 2 ? "md:mt-24" : undefined}>
              <figure>
                <blockquote className="font-display text-[clamp(1.5rem,2.4vw,2.125rem)] leading-snug italic">“{t.quote}”</blockquote>
                <figcaption className="mt-6 text-suave">
                  {t.names}
                  {t.occasion ? ` · ${t.occasion}` : ""}
                  {t.date ? ` · ${t.date}` : ""}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
