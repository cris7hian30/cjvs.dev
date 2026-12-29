import type { NextSeoProps } from "next-seo";
import type { Content } from "./content/en";

const BASE_URL = "https://www.cjvs.dev";

export const getSeo = (
  seo: Content["seo"],
  locale: string,
  pathname: string,
): NextSeoProps => {
  const path = pathname === "/" ? "" : pathname;
  const enUrl = `${BASE_URL}${path}`;
  const esUrl = `${BASE_URL}/es${path}`;
  const url = locale === "es" ? esUrl : enUrl;

  return {
    title: seo.title,
    description: seo.description,
    canonical: url,
    languageAlternates: [
      { hrefLang: "en", href: enUrl },
      { hrefLang: "es", href: esUrl },
      { hrefLang: "x-default", href: enUrl },
    ],
    openGraph: {
      url,
      title: seo.title,
      description: seo.description,
      locale: seo.ogLocale,
      images: [
        {
          // OG image paths must include the host in the URL
          url: `${BASE_URL}/images/default-share.jpg`,
          width: 1920,
          height: 1080,
          alt: "Cristhian Valadez",
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      handle: "@cris7hian30",
      site: "@cris7hian30",
      cardType: "summary_large_image",
    },
  };
};
