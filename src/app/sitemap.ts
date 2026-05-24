import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog-posts";
import { debtTypes } from "@/data/debt-types";
import { collectors } from "@/data/collectors";
import { landingPages } from "@/data/landing-pages";
import { programmaticPages } from "@/data/programmatic-pages";

const BASE_URL = "https://www.debtdefend.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/pricing`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/defend`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/rights`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools/violation-checker`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const debtTypeRoutes: MetadataRoute.Sitemap = debtTypes.map((type) => ({
    url: `${BASE_URL}/debt/${type.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const collectorRoutes: MetadataRoute.Sitemap = collectors.map(
    (collector) => ({
      url: `${BASE_URL}/collectors/${collector.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })
  );

  const landingPageRoutes: MetadataRoute.Sitemap = landingPages.map((lp) => ({
    url: `${BASE_URL}/lp/${lp.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const programmaticRoutes: MetadataRoute.Sitemap = programmaticPages.map(
    (page) => ({
      url: `${BASE_URL}/collections/${page.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })
  );

  return [
    ...staticRoutes,
    ...blogRoutes,
    ...debtTypeRoutes,
    ...collectorRoutes,
    ...landingPageRoutes,
    ...programmaticRoutes,
  ];
}
