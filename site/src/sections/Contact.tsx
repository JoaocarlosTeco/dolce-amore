import { Sprig } from "@/components/brand/Sprig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { instagramUrl, whatsappUrl } from "@/lib/site";
import type { Contact as ContactInfo } from "@/content/types";
import { ContactForm } from "./ContactForm";

export function Contact({ contact, occasions, asPage }: { contact: ContactInfo; occasions: string[]; asPage?: boolean }) {
  const Title = asPage ? "h1" : "h2";
  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className={`dark-section relative overflow-hidden bg-vinho text-marfim ${asPage ? "pt-40 pb-28 md:pt-48 md:pb-40" : "py-28 md:py-44"}`}
    >
      <Sprig className="pointer-events-none absolute top-16 -right-20 w-[min(40rem,90vw)] rotate-[160deg] text-champanhe opacity-[0.10]" />
      <div className="shell relative grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          {asPage ? (
            <Reveal>
              <p className="marking mb-6"><span lang="it">da capo</span><small>do começo</small></p>
              <Title id="contato-titulo" className="display-md">Vamos conversar <em>sobre o seu dia?</em></Title>
            </Reveal>
          ) : (
            <SectionHeading id="contato-titulo" marking="da capo" meaning="do começo" titleClassName="display-md" title={<>Vamos conversar <em>sobre o seu dia?</em></>} />
          )}
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[26rem] text-champanhe/90">
              Conte a data, o local e o tipo de celebração. A resposta vem com a formação, o roteiro musical e o orçamento.
            </p>
            <dl className="mt-12 space-y-6">
              <div>
                <dt className="text-[0.9375rem] text-ouro italic">Instagram</dt>
                <dd>
                  <a href={instagramUrl(contact.instagram)} target="_blank" rel="noopener" className="ink-link font-display text-[1.625rem]">
                    @{contact.instagram}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[0.9375rem] text-ouro italic">WhatsApp</dt>
                <dd>
                  {contact.whatsapp ? (
                    <a href={whatsappUrl(contact.whatsapp)} target="_blank" rel="noopener" className="ink-link font-display text-[1.625rem]">
                      Conversar agora
                    </a>
                  ) : (
                    <span className="text-champanhe/75">Número oficial em breve</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[0.9375rem] text-ouro italic">Onde estamos</dt>
                <dd className="font-display text-[1.625rem]">{contact.city}, {contact.state}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="md:col-span-6 md:col-start-7 md:pt-4">
          <ContactForm contact={contact} occasions={occasions} />
        </Reveal>
      </div>
    </section>
  );
}
