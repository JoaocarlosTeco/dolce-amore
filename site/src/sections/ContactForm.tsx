"use client";

import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import { instagramDm, whatsappUrl } from "@/lib/site";
import type { Contact } from "@/content/types";
import { Select } from "@/components/ui/Select";
import { DatePicker } from "@/components/ui/DatePicker";


/**
 * Não há servidor de formulário configurado (o site é estático), então o
 * formulário monta a mensagem e abre a conversa no WhatsApp, quando houver
 * número oficial, ou no Direct do Instagram, com o texto copiado.
 */
export function ContactForm({ contact, occasions }: { contact: Contact; occasions: string[] }) {
  const options = [...occasions.map(singular), "Outro"];
  const id = useId();
  const [status, setStatus] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const data = get("data")
      ? new Date(`${get("data")}T12:00:00`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" })
      : "a definir";
    const text = [
      `Olá, Grupo Dolce Amore! Meu nome é ${get("nome")}.`,
      `Ocasião: ${get("ocasiao")}`,
      `Data: ${data}`,
      `Local: ${get("local") || "a definir"}`,
      get("mensagem") ? `\n${get("mensagem")}` : "",
    ].join("\n");

    if (contact.whatsapp) {
      window.open(whatsappUrl(contact.whatsapp, text), "_blank", "noopener");
      setStatus("Abrimos o WhatsApp com a sua mensagem pronta. É só enviar.");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Mensagem copiada. Abrimos o Direct do Instagram: cole e envie.");
    } catch {
      setStatus("Abrimos o Direct do Instagram. Copie a mensagem do formulário e envie por lá.");
    }
    window.open(instagramDm(contact.instagram), "_blank", "noopener");
  }

  // "Casamentos" -> "Casamento", "Bodas e renovação de votos" fica como está
  function singular(o: string) {
    return o.split(" ").length === 1 ? o.replace(/s$/, "") : o;
  }

  const field =
    "mt-2 block w-full border-0 border-b border-marfim/35 bg-transparent px-0 py-3 text-[1.125rem] text-marfim placeholder:text-marfim/40 focus:border-champanhe focus:ring-0 focus:outline-none";
  const label = "block text-[0.9375rem] text-champanhe";

  return (
    <form onSubmit={onSubmit} className="grid gap-8 sm:grid-cols-2" aria-describedby={`${id}-nota`}>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-nome`} className={label}>Nome de vocês</label>
        <input id={`${id}-nome`} name="nome" required autoComplete="name" className={field} />
      </div>
      <div>
        <label id={`${id}-ocasiao-label`} htmlFor={`${id}-ocasiao`} className={label}>Ocasião</label>
        <Select id={`${id}-ocasiao`} name="ocasiao" options={options} defaultValue={options[0]} className={field.replace("block ", "")} />
      </div>
      <div>
        <label htmlFor={`${id}-data`} className={label}>Data do evento</label>
        <DatePicker id={`${id}-data`} name="data" className={field.replace("block ", "")} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-local`} className={label}>Local ou cidade</label>
        <input id={`${id}-local`} name="local" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-mensagem`} className={label}>Conte um pouco sobre o momento</label>
        <textarea id={`${id}-mensagem`} name="mensagem" rows={3} className={`${field} resize-y`} />
      </div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 whitespace-nowrap bg-marfim px-7 py-3 text-[1.0625rem] text-noite transition-colors duration-500 hover:bg-champanhe"
        >
          {contact.whatsapp ? "Enviar pelo WhatsApp" : "Enviar pelo Instagram"}
          <ArrowRight aria-hidden strokeWidth={1.25} className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
        </button>
        <p id={`${id}-nota`} className="max-w-xs text-[0.9375rem] text-champanhe/75">
          {contact.whatsapp
            ? "A mensagem abre pronta no WhatsApp do grupo."
            : "A mensagem é copiada e o Direct do Instagram abre em seguida."}
        </p>
      </div>
      <p role="status" aria-live="polite" className="text-champanhe sm:col-span-2">{status}</p>
    </form>
  );
}
