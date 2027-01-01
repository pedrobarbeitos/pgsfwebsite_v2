import type { MetadataRoute } from "next";
import { siteUrl } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/studio", "/process"].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
