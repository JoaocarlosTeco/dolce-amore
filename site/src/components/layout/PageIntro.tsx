import { Marking } from "../ui/Marking";
import { Reveal } from "../motion/Reveal";

type Props = { marking: string; meaning: string; title: React.ReactNode; children?: React.ReactNode };

/** Abertura das páginas internas: título grande, sem foto, para a foto da página ser a protagonista. */
export function PageIntro({ marking, meaning, title, children }: Props) {
  return (
    <header className="bg-marfim pt-40 md:pt-52">
      <div className="shell grid gap-10 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-7">
          <Marking term={marking} meaning={meaning} className="mb-6" />
          <h1 className="display-lg">{title}</h1>
        </Reveal>
        {children ? (
          <Reveal delay={0.1} className="text-suave md:col-span-4 md:col-start-9">
            {children}
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}
