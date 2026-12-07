// lib/seo.ts
import type { Metadata } from "next";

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
  image = "https://khaled-the-forge.vercel.app/og-image.jpg",
  keywords,
  siteName = "Khaled Hesham | The Forge",
  type = "website",
  twitterHandle = "@Heshamdev",
  robots = "index, follow",
}: SEOProps): Metadata {
  return {
    metadataBase: new URL("https://khaled-the-forge.vercel.app"),
    title,
    description,
    keywords: keywords?.join(", "), 
    openGraph: {
      title,
      description,
      url,
      type, 
      siteName,
      images: image ? [{ url: image, width: 1200, height: 630, alt: title }] : [],
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      creator: twitterHandle, // ضيف الـ handle
      images: image ? [image] : [],
    },
    robots: robots as Metadata["robots"],
    icons: {
      icon: "/icon.svg",
    },
  };
}
