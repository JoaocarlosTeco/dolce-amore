import { defineField, defineType } from "sanity";
import { photo } from "./fields";

export const home = defineType({
  name: "home",
  title: "Página inicial",
  type: "document",
  groups: [
    { name: "abertura", title: "Abertura", default: true },
    { name: "grupo", title: "O grupo" },
    { name: "jornada", title: "Como funciona" },
  ],
  fields: [
    defineField({ name: "tagline", title: "Frase principal", type: "text", rows: 2, group: "abertura" }),
    defineField({ name: "intro", title: "Apresentação curta", type: "text", rows: 3, group: "abertura" }),
    { ...photo("heroImage", "Foto de abertura", "Vertical, de preferência com os quatro. Mínimo 1600 px de largura."), group: "abertura" },
    defineField({
      name: "heroVideoMp4",
      title: "Vídeo de abertura (opcional)",
      description: "MP4 curto, sem som, até 8 MB. Não toca para quem pediu menos movimento ou economia de dados.",
      type: "file",
      options: { accept: "video/mp4" },
      group: "abertura",
    }),
    defineField({ name: "statement", title: "Frase de destaque", type: "text", rows: 2, group: "abertura" }),
    defineField({ name: "aboutTitle", title: "Título da seção", type: "string", group: "grupo" }),
    defineField({ name: "aboutParagraphs", title: "História do grupo", type: "array", of: [{ type: "text", rows: 4 }], group: "grupo" }),
    defineField({
      name: "aboutProvisional",
      title: "Texto ainda provisório",
      description: "Marque enquanto a história não estiver aprovada por todos. O site mostra o selo \"texto provisório\".",
      type: "boolean",
      initialValue: true,
      group: "grupo",
    }),
    { ...photo("groupPhoto", "Foto do grupo", "Horizontal, com os quatro."), group: "grupo" },
    defineField({
      name: "steps",
      title: "Passos do atendimento",
      type: "array",
      group: "jornada",
      of: [{ type: "object", fields: [{ name: "title", title: "Título", type: "string" }, { name: "text", title: "Texto", type: "text", rows: 2 }] }],
      validation: (r) => r.max(6),
    }),
    defineField({ name: "repertoireIntro", title: "Introdução do repertório", type: "text", rows: 3, group: "jornada" }),
  ],
  preview: { prepare: () => ({ title: "Página inicial" }) },
});
