import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/utils/seo";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Khaled Seif El-Nasr | Software Engineer | The Forge",
  description:
  "Hi, I'm Khaled Seif El-Nasr, a Software Engineer specializing in PHP, Laravel, and scalable web applications. Explore my projects and technical articles.",
  keywords: [
    "Khaled Seif El-Nasr",
    "Khaled Hesham",
    "Software Engineer",
    "Backend Developer",
    "PHP",
    "Laravel",
    "portfolio",
    "The Forge",
  ],
  openGraph: {
    title: "Khaled Seif El-Nasr | Software Engineer | The Forge",
    description:
    "Hi, I'm Khaled Seif El-Nasr, a Software Engineer specializing in PHP, Laravel, and scalable web applications.",
    url: `${SITE_URL}/`,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Khaled Seif El-Nasr | Software Engineer" }],
    siteName: "Khaled Seif El-Nasr",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@Heshamdev",
    creator: "@Heshamdev",
    title: "Khaled Seif El-Nasr | Software Engineer | The Forge",
    description:
    "Hi, I'm Khaled Seif El-Nasr, a Software Engineer specializing in PHP, Laravel, and scalable web applications.",
    images: [DEFAULT_OG_IMAGE],
  },
  icons: {
    icon: [
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon-48x48.png",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${outfit.variable}`} style={{ colorScheme: "dark" }}>
      <body
        className={`${outfit.className} bg-[#030712] dark:bg-deep-dark text-slate-100 font-sans antialiased selection:bg-cyan-500/20 selection:text-cyan-300 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
