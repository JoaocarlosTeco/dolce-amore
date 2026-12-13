import { defineField, defineType } from "sanity";
import { order, photo } from "./fields";

export const video = defineType({
  name: "video",
  title: "Vídeo",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "youtubeUrl",
      title: "Link do YouTube",
      description: "Pode ser público ou não listado. Deixe vazio para mostrar \"em breve\".",
      type: "url",
      validation: (r) => r.uri({ scheme: ["https"] }).custom((v) => (!v || /youtu\.?be/.test(v) ? true : "Use um link do YouTube.")),
    }),
    photo("thumbnail", "Capa", "Horizontal 16:9. O vídeo só carrega quando a pessoa clica."),
    order,
  ],
  orderings: [{ title: "Ordem", name: "ordem", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "youtubeUrl", media: "thumbnail" } },
});
