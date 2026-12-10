import type { MetadataRoute } from "next";

import { entries } from "@/content/explore";
import { site } from "@/content/site";
import { tools } from "@/content/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/tools", "/explore", "/projects", "/work", "/about"];
  const toolPages = tools
    .filter((t) => t.status === "available" && t.href?.startsWith("/"))
    .map((t) => t.href as string);
  const entryPages = entries.filter((e) => !e.draft).map((e) => `/explore/${e.slug}`);

  return [...pages, ...toolPages, ...entryPages].map((path) => ({ url: `${site.url}${path}` }));
}
