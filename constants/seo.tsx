import type { NextSeoProps } from "next-seo";

const BASE_URL = "https://cjvs.dev";
const DEFAULT_TITLE = `Cristhian Valadez | Senior React Native & Frontend Engineer`;
const DEFAULT_DESCRIPTION =
  "Software Engineer with more than 8 years of experience building mobile apps and web platforms with React Native, TypeScript, React, and Next.js.";

/**
 * Default SEO settings. These are the fallbacks if a `NextSeo` component is not
 * found on the page. For all options, @see https://github.com/garmeeh/next-seo
 */
export const DEFAULT_SEO: NextSeoProps = {
  titleTemplate: DEFAULT_TITLE,
  defaultTitle: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    url: BASE_URL,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    locale: "en-US",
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
