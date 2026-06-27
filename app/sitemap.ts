import { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { divisions } from "@/data/divisions";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://passport-guide.vercel.app";
  const routes: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    routes.push({
      url: `${baseUrl}/${locale}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    });

    routes.push({
      url: `${baseUrl}/${locale}/guide/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    });

    for (const [province, cities] of Object.entries(divisions)) {
      for (const city of Object.keys(cities)) {
        routes.push({
          url: `${baseUrl}/${locale}/city/${encodeURIComponent(province)}/${encodeURIComponent(city)}/`,
          lastModified: new Date(),
          changeFrequency: "monthly",
          priority: 0.7,
        });
      }
    }
  }

  return routes;
}
