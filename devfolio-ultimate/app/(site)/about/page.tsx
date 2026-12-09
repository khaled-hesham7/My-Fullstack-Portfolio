// app/about/page.tsx
import { generateSEO, siteUrl, DEFAULT_OG_IMAGE } from "@/utils/seo";
import { getApiBaseUrl } from "@/lib/utils";
import AboutClient from "./AboutClientPage";

const aboutPageUrl = siteUrl("/about");
const aboutPageTitle =
  "About Khaled Seif El-Nasr | Software Engineer";
const aboutPageDescription =
  "Learn more about Khaled Seif El-Nasr, a Software Engineer specializing in Backend Engineering (PHP/Laravel) and Quality Assurance. View skills, experience, and education.";
const aboutPageImage = DEFAULT_OG_IMAGE;

export const metadata = generateSEO({
  title: aboutPageTitle,
  description: aboutPageDescription,
  url: aboutPageUrl,
  image: aboutPageImage,
  type: "article",
  keywords: [
    "Khaled Hesham",
    "Backend Developer",
    "PHP",
    "Laravel",
    "portfolio",
    "skills",
    "experience",
    "about",
  ],
});

export default async function AboutPage() {
  let data = null;
  try {
    const apiBase = getApiBaseUrl();
    const res = await fetch(`${apiBase}/portfolio-data`, {
      cache: "no-store",
    });
    if (res.ok) {
      const payload = await res.json();
      if (payload.success) {
        data = payload.data;
      }
    }
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.warn("Failed to fetch portfolio data:", error);
    }
  }

  return <AboutClient data={data} />;
}

