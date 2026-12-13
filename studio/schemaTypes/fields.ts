import { defineField } from "sanity";

/** Imagem com texto alternativo obrigatório e ponto de foco para recortes. */
export const photo = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Descrição da imagem",
        description: "O que aparece na foto, para quem usa leitor de tela. Ex.: Mariana cantando na entrada da noiva.",
        type: "string",
        validation: (r) => r.required(),
      }),
    ],
  });

export const order = defineField({
  name: "order",
  title: "Ordem",
  description: "Números menores aparecem primeiro.",
  type: "number",
  initialValue: 10,
});

export const slug = (source = "title") =>
  defineField({ name: "slug", title: "Identificador", type: "slug", options: { source }, validation: (r) => r.required() });
