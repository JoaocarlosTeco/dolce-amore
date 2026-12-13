import { cache } from "react";
import { localContent } from "@/content/local";
import type { SiteContent } from "@/content/types";
import { fetchSanityContent, sanityEnabled } from "./sanity";

/**
 * Conteúdo do site, resolvido no build (o site é estático).
 * Com o Sanity configurado, o conteúdo vem de lá; sem ele, do arquivo local.
 */
export const getContent = cache(async (): Promise<SiteContent> => {
  if (!sanityEnabled) return localContent;
  return fetchSanityContent(localContent);
});
