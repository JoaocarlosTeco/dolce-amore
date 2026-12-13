import { defineField, defineType } from "sanity";
import { order, photo, slug } from "./fields";

export const moment = defineType({
  name: "moment",
  title: "Experiência",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título", type: "string", validation: (r) => r.required() }),
    slug(),
    defineField({ name: "marking", title: "Andamento (italiano)", type: "string", description: "Ex.: adagio, cantabile, vivace." }),
    defineField({ name: "markingMeaning", title: "Tradução do andamento", type: "string" }),
    defineField({ name: "text", title: "Texto", type: "text", rows: 4, validation: (r) => r.required() }),
    photo("photo", "Foto"),
    order,
  ],
  orderings: [{ title: "Ordem", name: "ordem", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "marking", media: "photo" } },
});
