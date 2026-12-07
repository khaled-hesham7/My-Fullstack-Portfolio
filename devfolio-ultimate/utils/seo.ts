import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://khaled-seif-elnasr.vercel.app"
).replace(/\/+$/, "");

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export function siteUrl(path: string = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

interface SEOProps {
  title: string;
  description: string;
  url: string;
  image?: string;
  keywords?: string[];
  siteName?: string;
  type?: "website" | "article";
  twitterHandle?: string;
  robots?: string;
}

export function generateSEO({
  title,
  description,
  url,
  image = DEFAULT_OG_IMAGE,
  keywords,
  siteName = "Khaled Hesham | The Forge",
  type = "website",
  twitterHandle = "@Heshamdev",
  robots = "index, follow",
}: SEOProps): Metadata {
  const canonicalUrl = url.startsWith("http") ? url : siteUrl(url);
  const isNoIndex = robots.toLowerCase().includes("noindex");

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: keywords?.join(", "),
    ...(isNoIndex ? {} : { alternates: { canonical: canonicalUrl } }),
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type,
      siteName,
      images: image
        ? [{ url: image, width: 1200, height: 630, alt: title }]
        : [],
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      creator: twitterHandle,
      images: image ? [image] : [],
    },
    robots: robots as Metadata["robots"],
    icons: {
      icon: "/icon.svg",
    },
  };
}
