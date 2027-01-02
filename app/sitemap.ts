import type { MetadataRoute } from "next";
import { cities } from "./locations/data";
import { getAllPosts } from "@/lib/blog";
import { services } from "@/lib/services";
import { SITE_LAST_UPDATED } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const servicePages = services.map((sv) => ({
    url: `https://www.raintreems.com/services/${sv.slug}`,
    lastModified: new Date(SITE_LAST_UPDATED),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));
  const locationPages = cities.map((c) => ({
    url: c.canonical,
    lastModified: new Date(SITE_LAST_UPDATED),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogPosts = posts.map((post) => ({
    url: `https://www.raintreems.com/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: "https://www.raintreems.com",
      lastModified: new Date(SITE_LAST_UPDATED),
      changeFrequency: "monthly" as const,
      priority: 1,
    },
    { url: "https://www.raintreems.com/privacy", lastModified: new Date(SITE_LAST_UPDATED), changeFrequency: "yearly" as const, priority: 0.2 },
    { url: "https://www.raintreems.com/terms", lastModified: new Date(SITE_LAST_UPDATED), changeFrequency: "yearly" as const, priority: 0.2 },
    {
      url: "https://www.raintreems.com/blog",
      lastModified: new Date(posts[0]?.date ?? SITE_LAST_UPDATED),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: "https://www.raintreems.com/about",
      lastModified: new Date(SITE_LAST_UPDATED),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    },
    ...servicePages,
    ...locationPages,
    ...blogPosts,
  ];
}
