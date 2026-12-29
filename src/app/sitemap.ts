import type { MetadataRoute } from "next";
import { CARDS_PAGE_PATH } from "@/data/cards";
import { categoryPath } from "@/data/categoryPaths";
import { categories } from "@/data/products";
import { SITE_URL } from "@/data/site";
import { TELECOM_PAGE_PATH } from "@/data/telecom";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}${CARDS_PAGE_PATH}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}${TELECOM_PAGE_PATH}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...categories.map((category) => ({
      url: `${SITE_URL}${categoryPath(category.id)}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
