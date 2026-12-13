import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/galeria/", "/repertorio/", "/contato/"].map((path, i) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: i === 0 ? 1 : 0.7,
  }));
}
