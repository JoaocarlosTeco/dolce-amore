import { defineArrayMember, defineField, defineType } from "sanity";
import { order, slug } from "./fields";

export const repertoireGroup = defineType({
  name: "repertoireGroup",
  title: "Momento do repertório",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Momento", type: "string", description: "Ex.: Entrada da noiva.", validation: (r) => r.required() }),
    slug(),
    defineField({ name: "description", title: "Descrição", type: "string" }),
    defineField({
      name: "songs",
      title: "Músicas",
      description: "Só músicas que o grupo já toca.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", title: "Música", type: "string", validation: (r) => r.required() }),
            defineField({ name: "artist", title: "Artista ou compositor", type: "string" }),
          ],
          preview: { select: { title: "title", subtitle: "artist" } },
        }),
      ],
    }),
    order,
  ],
  orderings: [{ title: "Ordem", name: "ordem", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", songs: "songs" }, prepare: ({ title, songs }) => ({ title, subtitle: `${songs?.length ?? 0} músicas` }) },
});
