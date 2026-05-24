import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/defend/preview/"],
    },
    sitemap: "https://www.debtdefend.app/sitemap.xml",
  };
}
