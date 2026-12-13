import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Configurações e contato",
  type: "document",
  groups: [
    { name: "contato", title: "Contato", default: true },
    { name: "seo", title: "Busca (SEO)" },
  ],
  fields: [
    defineField({ name: "instagram", title: "Instagram", type: "string", group: "contato", initialValue: "grupodolceamore", description: "Só o usuário, sem @." }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp oficial",
      type: "string",
      group: "contato",
      description: "Com DDI e DDD, ex.: 55 79 99999-9999. Enquanto estiver vazio, o formulário encaminha para o Instagram.",
      validation: (r) => r.custom((v) => (!v || v.replace(/\D/g, "").length >= 12 ? true : "Inclua 55 e o DDD.")),
    }),
    defineField({ name: "email", title: "E-mail", type: "string", group: "contato", validation: (r) => r.email() }),
    defineField({ name: "city", title: "Cidade", type: "string", group: "contato", initialValue: "Aracaju" }),
    defineField({ name: "state", title: "Estado", type: "string", group: "contato", initialValue: "Sergipe" }),
    defineField({
      name: "occasions",
      title: "Tipos de evento",
      description: "Aparecem nas experiências, no topo do site e no formulário. Ex.: Casamentos, Formaturas, Batismos.",
      type: "array",
      group: "contato",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({ name: "seoTitle", title: "Título no Google", type: "string", group: "seo", validation: (r) => r.max(65) }),
    defineField({ name: "seoDescription", title: "Descrição no Google", type: "text", rows: 3, group: "seo", validation: (r) => r.max(160) }),
  ],
  preview: { prepare: () => ({ title: "Configurações e contato" }) },
});
