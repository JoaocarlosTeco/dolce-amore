import { Monogram } from "@/components/brand/Monogram";
import { ButtonLink } from "@/components/ui/ButtonLink";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center bg-marfim px-6 pt-32 pb-20 text-center">
      <div>
        <Monogram className="mx-auto h-20 w-auto text-ouro" />
        <p className="marking mt-10 justify-center"><span lang="it">fermata</span><small>uma pausa</small></p>
        <h1 className="display-md mt-4">Esta página <em>saiu do compasso.</em></h1>
        <ButtonLink href="/" className="mt-10">Voltar ao início</ButtonLink>
      </div>
    </section>
  );
}
