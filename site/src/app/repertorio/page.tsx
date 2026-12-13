import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { Repertoire } from "@/sections/Repertoire";
import { Contact } from "@/sections/Contact";

export const metadata: Metadata = {
  title: "Repertório",
  description: "Repertório do Grupo Dolce Amore organizado pelos momentos da cerimônia de casamento e da recepção, em Aracaju, Sergipe.",
  alternates: { canonical: "/repertorio/" },
};

export default async function RepertorioPage() {
  const c = await getContent();
  return (
    <div className="pt-16">
      <Repertoire repertoire={c.repertoire} asPage />
      <Contact contact={c.contact} occasions={c.occasions} />
    </div>
  );
}
