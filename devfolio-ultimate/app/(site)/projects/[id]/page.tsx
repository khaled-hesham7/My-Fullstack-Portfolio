import { getApiBaseUrl, resolveImageUrl } from "@/lib/utils";
import { siteUrl, DEFAULT_OG_IMAGE, SITE_URL } from "@/utils/seo";
import ProjectDetailClient from "./ProjectDetailClient";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ id: string }>;
}

// Dynamic SEO per project
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  try {
    const res = await fetch(`${getApiBaseUrl()}/projects/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return { title: "Project Not Found" };
    const payload = await res.json();
    const p = payload.data;
    const url = siteUrl(`/projects/${id}`);
    const ogImage = resolveImageUrl(p.image_url, DEFAULT_OG_IMAGE);
    return {
      title: `${p.title} | Projects | Khaled Seif El-Nasr`,
      description: p.description?.slice(0, 160) || "Project details",
      alternates: { canonical: url },
      openGraph: {
        title: p.title,
        description: p.description?.slice(0, 160),
        url,
        type: "website",
        images: [{ url: ogImage, width: 1200, height: 630, alt: p.title }],
      },
      twitter: {
        card: "summary_large_image",
        title: p.title,
        description: p.description?.slice(0, 160),
        images: [ogImage],
      },
    };
  } catch {
    return { title: "Project | Khaled Hesham" };
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params;

  let project = null;
  try {
    const res = await fetch(`${getApiBaseUrl()}/projects/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) notFound();
    const payload = await res.json();
    if (payload.success) project = payload.data;
  } catch {
    notFound();
  }

  if (!project) notFound();

  const url = siteUrl(`/projects/${id}`);
  const ogImage = resolveImageUrl(project.image_url, DEFAULT_OG_IMAGE);
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    image: ogImage,
    url,
    author: {
      "@type": "Person",
      name: "Khaled Seif El-Nasr",
      url: `${SITE_URL}/`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <ProjectDetailClient project={project} />
    </>
  );
}
