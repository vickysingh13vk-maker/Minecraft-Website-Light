import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { siteUrl } from "@/lib/site";

const base = siteUrl;
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [
    string,
    MetadataRoute.Sitemap[number]["changeFrequency"],
    number,
  ][] = [
    ["/", "weekly", 1],
    ["/products", "weekly", 0.9],
    ...products.map(
      (p) =>
        [`/products/${p.slug}`, "monthly", 0.8] as [string, "monthly", number],
    ),
    ["/stores", "weekly", 0.7],
    ["/about", "monthly", 0.6],
    ["/gallery", "monthly", 0.5],
    ["/faq", "monthly", 0.6],
    ["/contact", "monthly", 0.6],
    ["/privacy", "yearly", 0.2],
    ["/trademarks", "yearly", 0.2],
  ];
  return pages.map(([path, changeFrequency, priority]) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
