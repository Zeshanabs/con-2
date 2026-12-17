import type { MetadataRoute } from "next";
import { listings, societies, posts, site, listingUrl } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const statics = ["", "/properties", "/buy", "/rent", "/sell", "/new-projects", "/construction", "/tenders", "/about", "/contact", "/blog"];
  return [
    ...statics.map((p) => ({ url: `${site.url}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8 })),
    ...societies.map((s) => ({ url: `${site.url}/properties/islamabad/${s.slug}`, lastModified: now, changeFrequency: "daily" as const, priority: 0.7 })),
    ...listings.map((l) => ({ url: `${site.url}${listingUrl(l)}`, lastModified: new Date(l.postedAt), changeFrequency: "weekly" as const, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
