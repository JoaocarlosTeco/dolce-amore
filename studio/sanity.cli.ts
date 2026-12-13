import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET ?? "production",
  },
  // vira https://dolceamore.sanity.studio quando rodar `npm run deploy` (gratuito)
  studioHost: "dolceamore",
});
