import type { MetadataRoute } from "next";
import { urlDoSite } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${urlDoSite}/sitemap.xml` };
}
