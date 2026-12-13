import Link from "next/link";
import { Monogram } from "../brand/Monogram";
import { Wordmark } from "../brand/Wordmark";
import { Sprig } from "../brand/Sprig";
import { instagramUrl, nav, whatsappUrl } from "@/lib/site";
import type { Contact } from "@/content/types";

export function Footer({ contact }: { contact: Contact }) {
  const year = new Date().getFullYear();
  return (
    <footer className="dark-section relative overflow-hidden bg-noite text-marfim">
      <Sprig className="pointer-events-none absolute -right-16 bottom-24 w-[min(34rem,70vw)] text-champanhe opacity-[0.12]" />
      <div className="shell relative grid gap-14 pt-24 pb-12 md:grid-cols-12 md:pt-32">
        <div className="md:col-span-5">
          <Monogram className="mb-10 h-24 w-auto text-champanhe md:h-32" />
          <Wordmark className="h-auto w-[min(22rem,80%)]" grupoClassName="text-champanhe" />
          <p className="mt-6 max-w-sm text-champanhe/85">
            Música ao vivo para casamentos, cerimônias e celebrações em {contact.city}, {contact.state}.
          </p>
        </div>

        <nav aria-label="Rodapé" className="md:col-span-3 md:col-start-7">
          <h2 className="mb-5 font-display text-base text-ouro italic">Navegue</h2>
          <ul className="space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="ink-link">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="mb-5 font-display text-base text-ouro italic">Contato</h2>
          <ul className="space-y-2">
            <li>
              <a href={instagramUrl(contact.instagram)} className="ink-link" rel="noopener" target="_blank">
                @{contact.instagram}
              </a>
            </li>
            {contact.whatsapp ? (
              <li><a href={whatsappUrl(contact.whatsapp)} className="ink-link" rel="noopener" target="_blank">WhatsApp</a></li>
            ) : null}
            {contact.email ? (
              <li><a href={`mailto:${contact.email}`} className="ink-link">{contact.email}</a></li>
            ) : null}
            <li className="pt-3 text-champanhe/85">
              {contact.city}, {contact.state}
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-2 border-t border-marfim/12 pt-8 text-[0.9375rem] text-champanhe/70 sm:flex-row sm:justify-between md:col-span-12">
          <p>© {year} Grupo Dolce Amore</p>
          <p>João · Mariana · Augusto · Emerson</p>
        </div>
      </div>
    </footer>
  );
}
