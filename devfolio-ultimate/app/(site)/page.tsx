import Blogs from "./components/Blogs";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import { generateSEO, siteUrl, DEFAULT_OG_IMAGE } from "@/utils/seo";
import { getApiBaseUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const homePageUrl = siteUrl("/");
const homePageTitle = "Khaled Seif El-Nasr | Software Engineer | The Forge";
const homePageDescription =
  "Portfolio of Khaled Seif El-Nasr, a Software Engineer specializing in PHP, Laravel, and scalable web applications. Explore my projects, technical articles, and skills.";
const homePageImage = DEFAULT_OG_IMAGE;

export const metadata = generateSEO({
  title: homePageTitle,
  description: homePageDescription,
  url: homePageUrl,
  image: homePageImage,
  type: "website",
  keywords: [
    "Khaled Hesham",
    "Backend Developer",
    "PHP",
    "Laravel",
    "Sunctum",
    "web development",
    "portfolio",
    "software engineer",
  ],
});

export default async function Home() {
  let data = null;
  try {
    const apiBase = getApiBaseUrl();
    const res = await fetch(`${apiBase}/Home`, { cache: "no-store" });
    if (res.ok) {
      const payload = await res.json();
      if (payload.success) {
        data = payload.data;
      }
    }
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.warn("Failed to fetch home page data:", error);
    }
  }

  return (
    <>
      <Hero data={data} />
      <Projects data={data} />
      <Blogs data={data} />
    </>
  );
}
