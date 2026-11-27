
import type { MetadataRoute } from "next";
import { client } from "@/lib/sanity";

// Regenerate the sitemap every hour.
export const revalidate = 3600;

interface SitemapPost {
  slug: string;
  updatedAt: string;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.jusfishyandbeyond.com";

  // 1. CORE WEBSITE PAGES
  const corePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/` },
    { url: `${baseUrl}/menu` },
    { url: `${baseUrl}/gallery` },
    { url: `${baseUrl}/catering` },
    { url: `${baseUrl}/about` },
    { url: `${baseUrl}/contact` },
    { url: `${baseUrl}/bar` },
    { url: `${baseUrl}/stories` },
  ];

  // 2. FETCH PUBLISHED SANITY ARTICLES
  const posts = await client.fetch<SitemapPost[]>(
    `*[
      _type == "post" &&
      defined(slug.current) &&
      slug.current != "" &&
      !(_id in path("drafts.**"))
    ] {
      "slug": slug.current,
      "updatedAt": _updatedAt
    }`,
    {},
    {
      perspective: "published",
      next: { revalidate: 3600 },
    }
  );

  // 3. GENERATE DYNAMIC ARTICLE URLS
  const blogUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/stories/${post.slug}`,
    lastModified: new Date(post.updatedAt),
  }));

  // 4. COMBINE CORE PAGES AND ARTICLES
  return [...corePages, ...blogUrls];
}
