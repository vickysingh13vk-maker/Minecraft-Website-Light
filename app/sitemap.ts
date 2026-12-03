import type { MetadataRoute } from "next";

const base = "https://urbanpouch.co.uk";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/quote/b2b`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/quote/b2c`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/stores`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/trademarks`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
