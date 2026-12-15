import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";
import { locations } from "@/lib/locations";
import { servicePages } from "@/lib/servicePages";
import { coproCities } from "@/lib/coproCities";
import { articles } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...locations.map((location) => ({
      url: `${siteConfig.url}/nettoyage-bureaux/${location.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...servicePages.map((service) => ({ url: `${siteConfig.url}/services/${service.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 })), { url: `${siteConfig.url}/nettoyage-hauts-de-seine-92`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.85 }, ...coproCities.map((city) => ({ url: `${siteConfig.url}/nettoyage-copropriete/${city.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 })), ...articles.map((article) => ({ url: `${siteConfig.url}/blog/${article.slug}`, lastModified: new Date(article.date), changeFrequency: "monthly" as const, priority: 0.6 })),
    {
      url: `${siteConfig.url}/tarifs`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${siteConfig.url}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/blog/pourquoi-externaliser-nettoyage-bureaux-nanterre-idf`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/blog/prix-nettoyage-professionnel-ile-de-france`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/faq`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
