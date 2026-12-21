import type { MetadataRoute } from "next";
import { urlDoSite } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/cardapio", "/destaques", "/combos"].map((rota) => ({
    url: `${urlDoSite}${rota}`,
    changeFrequency: "weekly",
    priority: rota === "" ? 1 : 0.8,
  }));
}
