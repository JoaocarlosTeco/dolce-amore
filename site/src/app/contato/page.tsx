import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { Contact } from "@/sections/Contact";

export const metadata: Metadata = {
  title: "Solicitar orçamento",
  description: "Peça um orçamento de música ao vivo para casamento, formatura, batismo ou outra celebração em Aracaju, Sergipe, com o Grupo Dolce Amore.",
  alternates: { canonical: "/contato/" },
};

export default async function ContatoPage() {
  const c = await getContent();
  return <Contact contact={c.contact} occasions={c.occasions} asPage />;
}
