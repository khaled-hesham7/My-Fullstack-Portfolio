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
  title: "Khaled Hesham | Backend Developer | The Forge",
  description:
    "Hi, I'm Khaled, a Backend Developer and Social Work student. Explore my projects and articles on PHP, Laravel, and more.",
  keywords: [
    "Khaled Hesham",
    "Backend Developer",
    "PHP",
    "Laravel",
    "Computer Science",
    "portfolio",
    "the Forge",
  ],
  openGraph: {
    title: "Khaled Hesham | Backend Developer | The Forge",
    description:
      "Hi, I'm Khaled, a Backend Developer and Social Work student. Explore my projects and articles on PHP, Laravel, and more.",
    url: `${SITE_URL}/`,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Khaled Hesham | The Forge" }],
    siteName: "The Forge",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@Heshamdev",
    creator: "@Heshamdev",
    title: "Khaled Hesham | Backend Developer | The Forge",
    description:
      "Hi, I'm Khaled, a Backend Developer and Social Work student. Explore my projects and articles on PHP, Laravel, and more.",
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
