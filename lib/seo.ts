import type { Metadata } from "next";
import { BUSINESS } from "./farmstay";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://aishwaryamfarmstay.in";

export const DEFAULT_OG_IMAGE = {
  url: "/images/hero-farmhouse.jpg",
  width: 1344,
  height: 756,
  type: "image/jpeg",
  alt: "Aishwaryam Farmstay in Coimbatore surrounded by lush greenery and private swimming pool",
} as const;

export const SITE_KEYWORDS = [
  "Aishwaryam Farmstay",
  "Aishwaryam Farmstay Coimbatore",
  "farmstay in Coimbatore",
  "farmhouse in Coimbatore",
  "private pool farmhouse Coimbatore",
  "family farmhouse Coimbatore",
  "farmhouse for 15 guests Coimbatore",
  "weekend getaway near Coimbatore",
  "nature stay Coimbatore Tamil Nadu",
  "group stay farmhouse Coimbatore",
];

interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  absoluteTitle?: boolean;
  keywords?: string[];
  image?: {
    url: string;
    width?: number;
    height?: number;
    type?: string;
    alt?: string;
  };
}

export function createPageMetadata({
  title,
  description,
  path = "/",
  absoluteTitle = false,
  keywords = SITE_KEYWORDS,
  image = DEFAULT_OG_IMAGE,
}: PageMetadataOptions): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const ogTitle = absoluteTitle ? title : `${title} | ${BUSINESS.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalPath,
      siteName: BUSINESS.name,
      title: ogTitle,
      description,
      countryName: "India",
      phoneNumbers: ["+91 96264 39777", "+91 8838249450"],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [
        {
          url: image.url,
          alt: image.alt ?? DEFAULT_OG_IMAGE.alt,
        },
      ],
    },
  };
}
