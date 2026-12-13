import { Monogram } from "@/components/brand/Monogram";
import { Reveal } from "@/components/motion/Reveal";

/** A frase de posicionamento, com a segunda oração em itálico. */
export function Statement({ text }: { text: string }) {
  const cut = text.indexOf(". ");
  const [first, rest] = cut > 0 ? [text.slice(0, cut + 1), text.slice(cut + 2)] : [text, ""];
  return (
    <section aria-label="Manifesto" className="bg-marfim py-28 md:py-44">
      <div className="shell grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-2 md:pt-4">
          <Monogram className="h-12 w-auto text-ouro md:h-14" />
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-9 md:col-start-4">
          <p className="display-md text-vinho">
            {first} {rest ? <em className="text-bordo">{rest}</em> : null}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
