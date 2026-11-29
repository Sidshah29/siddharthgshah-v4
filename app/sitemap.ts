import type { MetadataRoute } from "next";
import { identity } from "@/lib/identity";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: identity.siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${identity.siteUrl}/writing/states-that-pay`, changeFrequency: "yearly", priority: 0.6 },
  ];
}
