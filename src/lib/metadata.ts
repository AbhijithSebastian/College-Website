import type { Metadata } from "next";

export const SITE_URL = "https://sjcetpalai.ac.in";
export const SITE_NAME = "SJCET Palai (Autonomous)";
export const SITE_OG_IMAGE =
  "https://sjcetpalai.ac.in/wp-content/uploads/2017/12/Sjc113-1.jpg";
export const SITE_OG_IMAGE_ALT = "SJCET Palai campus";

type PageMetadataInput = {
  /** Page title, without the site suffix. */
  title: string;
  /** Short page description for search results and link previews. */
  description: string;
  /** Route path, starting with a slash, for example "/naac". */
  path: string;
};

/**
 * Title and description plus the Open Graph and Twitter fields that social
 * apps need. Without them, link previews fall back to the site-wide card in
 * the root layout.
 */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const url = `${SITE_URL}${path}`;
  const shareTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: shareTitle,
      description,
      url,
      images: [
        {
          url: SITE_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: SITE_OG_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [SITE_OG_IMAGE],
    },
  };
}
