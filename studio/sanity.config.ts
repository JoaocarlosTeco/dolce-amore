import { defineConfig } from "sanity";
import { structureTool, type StructureResolver } from "sanity/structure";
import { schemaTypes, singletons } from "./schemaTypes";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID ?? "";
const dataset = process.env.SANITY_STUDIO_DATASET ?? "production";

// Configurações, Página inicial e Galeria existem uma vez só: aparecem como itens fixos.
const structure: StructureResolver = (S) =>
  S.list()
    .title("Conteúdo")
    .items([
      S.listItem().title("Configurações e contato").id("siteSettings").child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.listItem().title("Página inicial").id("home").child(S.document().schemaType("home").documentId("home")),
      S.listItem().title("Galeria").id("gallery").child(S.document().schemaType("gallery").documentId("gallery")),
      S.divider(),
      S.documentTypeListItem("member").title("Integrantes"),
      S.documentTypeListItem("moment").title("Experiências"),
      S.documentTypeListItem("video").title("Vídeos"),
      S.documentTypeListItem("repertoireGroup").title("Repertório"),
      S.documentTypeListItem("testimonial").title("Depoimentos"),
    ]);

export default defineConfig({
  name: "dolce-amore",
  title: "Grupo Dolce Amore",
  projectId,
  dataset,
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !singletons.has(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      singletons.has(schemaType) ? actions.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action)) : actions,
  },
});
