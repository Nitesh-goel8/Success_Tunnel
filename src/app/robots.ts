import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { services } from "@/constants/services";
import { blogPosts } from "@/constants/blog";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
