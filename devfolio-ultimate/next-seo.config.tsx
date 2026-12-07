// next-seo.config.ts
import { DefaultSeoProps } from "next-seo";

const config: DefaultSeoProps = {
  title: "Devfolio | Portfolio Website",
  description:
    "Devfolio is a portfolio website for developers to showcase their projects and skills.",
  canonical: "https://khaled-seif-elnasr.vercel.app/",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://khaled-seif-elnasr.vercel.app/",
    siteName: "Khaled Hesham | The Forge",
    images: [
      {
        url: "https://khaled-seif-elnasr.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Khaled Hesham | The Forge",
      },
    ],
  },
  twitter: {
    handle: "@yourhandle",
    site: "@yourwebsite",
    cardType: "summary_large_image",
  },
};

export default config;
