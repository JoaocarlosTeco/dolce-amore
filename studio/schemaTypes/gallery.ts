import { defineArrayMember, defineField, defineType } from "sanity";

export const gallery = defineType({
  name: "gallery",
  title: "Galeria",
  type: "document",
  fields: [
    defineField({
      name: "images",
      title: "Fotos",
      description: "Arraste para mudar a ordem. As seis primeiras aparecem na página inicial. Só fotos dos eventos do grupo, com autorização do fotógrafo.",
      type: "array",
      options: { layout: "grid" },
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Descrição da imagem", type: "string", validation: (r) => r.required() }),
            defineField({ name: "caption", title: "Legenda (opcional)", type: "string" }),
          ],
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Galeria" }) },
});
