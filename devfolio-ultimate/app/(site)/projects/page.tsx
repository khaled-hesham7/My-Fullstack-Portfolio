import ProjectsClientPage from "./ProjectsClientPage";
import { generateSEO } from "@/utils/seo";
const projectsPageUrl = "https://khaled-the-forge.vercel.app/projects";
const projectsPageTitle =
  "Projects | Khaled Hesham | Backend Developer | The Forge";
const projectsPageDescription =
  "Explore the projects built by Khaled Hesham, showcasing skills in React, Next.js, TypeScript, and modern web development.";
const projectsPageImage = "https://khaled-the-forge.vercel.app/og-image.jpg"; // OG/Twitter image

export const metadata = generateSEO({
  title: projectsPageTitle,
  description: projectsPageDescription,
  url: projectsPageUrl,
  image: projectsPageImage,
  type: "website",
  keywords: [
    "Khaled Hesham",
    "projects",
    "portfolio",
    "Backend developer",
    "React",
    "Next.js",
    "TypeScript",
    "web development",
  ],
});

const Projects = () => {
  return <ProjectsClientPage />;
};

export default Projects;
