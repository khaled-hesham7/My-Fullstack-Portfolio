
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MouseGlow from "./components/MouseGlow";
import ScatteredBackdrop from "./components/ScatteredBackdrop";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/utils/seo";

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Khaled Seif El-Nasr",
      alternateName: "The Forge",
      description:
        "Portfolio, projects, and technical articles of Khaled Seif El-Nasr, Software Engineer specializing in PHP, Laravel, and modern web architecture.",
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Khaled Seif El-Nasr",
      url: `${SITE_URL}/`,
      image: DEFAULT_OG_IMAGE,
      jobTitle: "Software Engineer",
      sameAs: [
        "https://github.com/khaled-hesham7",
        "https://www.linkedin.com/in/khaled-hesham-031a08233/",
        "https://twitter.com/Heshamdev",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
      />
      <MouseGlow />
      <ScatteredBackdrop />
      <Navbar />
      <main className="min-h-screen pt-12">{children}</main>
      <Footer />
    </>
  );
}

