import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Depoimento",
  type: "document",
  fields: [
    defineField({ name: "quote", title: "Depoimento", type: "text", rows: 5, description: "Exatamente como o casal ou cliente escreveu.", validation: (r) => r.required() }),
    defineField({ name: "names", title: "Quem escreveu", type: "string", description: "Ex.: Ana e Pedro.", validation: (r) => r.required() }),
    defineField({ name: "occasion", title: "Ocasião", type: "string", description: "Ex.: Casamento na Igreja São Salvador." }),
    defineField({ name: "date", title: "Data do evento", type: "date" }),
    defineField({
      name: "authorized",
      title: "Autorização para publicar",
      description: "Confirme que a pessoa autorizou o uso do texto e do nome no site.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "published",
      title: "Mostrar no site",
      type: "boolean",
      initialValue: false,
      validation: (r) => r.custom((v, ctx) => (v && !(ctx.document as { authorized?: boolean })?.authorized ? "Marque a autorização antes de publicar." : true)),
    }),
  ],
  preview: { select: { title: "names", subtitle: "occasion" } },
});
