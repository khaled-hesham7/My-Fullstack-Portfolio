import type { MetadataRoute } from "next";
import { SITE_URL } from "@/utils/seo";
import { getApiBaseUrl } from "@/lib/utils";

export const revalidate = 3600;

interface ApiArticle {
  id: number | string;
  slug?: string;
  updated_at?: string;
  date?: { raw?: string };
}

interface ApiProject {
  id: number | string;
  updated_at?: string;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blog/personal`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const apiBase = getApiBaseUrl();
  const dynamicRoutes: MetadataRoute.Sitemap = [];

  try {
    const [articlesRes, projectsRes] = await Promise.all([
      fetch(`${apiBase}/articles?per_page=100`, { next: { revalidate: 3600 } }),
      fetch(`${apiBase}/projects`, { next: { revalidate: 3600 } }),
    ]);

    if (articlesRes.ok) {
      const payload = await articlesRes.json();
      const articles: ApiArticle[] = payload?.data?.data || payload?.data || [];
      if (Array.isArray(articles)) {
        for (const post of articles) {
          const slugOrId = post.slug || post.id;
          if (!slugOrId) continue;
          const rawDate = post.updated_at || post.date?.raw;
          dynamicRoutes.push({
            url: `${SITE_URL}/blog/${slugOrId}`,
            lastModified: rawDate ? new Date(rawDate) : now,
            changeFrequency: "monthly",
            priority: 0.7,
          });
        }
      }
    }

    if (projectsRes.ok) {
      const payload = await projectsRes.json();
      const projects: ApiProject[] = payload?.data?.data || payload?.data || [];
      if (Array.isArray(projects)) {
        for (const project of projects) {
          if (!project.id) continue;
          dynamicRoutes.push({
            url: `${SITE_URL}/projects/${project.id}`,
            lastModified: project.updated_at ? new Date(project.updated_at) : now,
            changeFrequency: "monthly",
            priority: 0.7,
          });
        }
      }
    }
  } catch {
    // Fallback cleanly to static routes if API is unreachable at build time
  }

  return [...staticRoutes, ...dynamicRoutes];
}
