import { defineField, defineType } from "sanity";
import { order, photo, slug } from "./fields";

export const member = defineType({
  name: "member",
  title: "Integrante",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Nome", type: "string", validation: (r) => r.required() }),
    { ...slug("name"), description: "Use joao, mariana, augusto ou emerson para manter as fotos provisórias certas enquanto não houver foto." },
    defineField({ name: "initial", title: "Inicial em destaque", type: "string", validation: (r) => r.max(1) }),
    defineField({ name: "role", title: "Voz e instrumento", type: "string", description: "Ex.: Voz e violino." }),
    defineField({ name: "bio", title: "Sobre", type: "text", rows: 4, description: "Escrito ou aprovado pelo próprio integrante." }),
    photo("photo", "Retrato", "Vertical, 4:5."),
    order,
  ],
  orderings: [{ title: "Ordem", name: "ordem", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
});
