import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { articles } from "@/data/news";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/partners", "/news", "/careers", "/contact", "/policies-and-terms"];
  return [
    ...pages.map((p) => ({
      url: `${SITE_URL}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : p === "/policies-and-terms" ? 0.3 : 0.8,
    })),
    ...articles.map((a) => ({
      url: `${SITE_URL}/news/${a.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
