import type { Metadata } from "next";
import { BUSINESS } from "./farmstay";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://www.aishwaryamfarmstay.com";

export const HOME_OG_IMAGE = {
  url: "/images/og-home.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Aishwaryam Farmstay in Semmedu, Coimbatore — Resort Luxury in Nature, stays starting ₹15,000",
} as const;

export const DEFAULT_OG_IMAGE = {
  url: "/images/hero-farmhouse-aerial.jpg",
  width: 1280,
  height: 959,
  type: "image/jpeg",
  alt: "Aerial view of Aishwaryam Farmstay in Coimbatore surrounded by lush green farms, hills, and private swimming pool",
} as const;

export const SITE_KEYWORDS = [
  "Aishwaryam Farmstay",
  "Aishwaryam Farm Stay",
  "Aishwaryam Farmstay Coimbatore",
  "farmstay in Semmedu Coimbatore",
  "farmhouse in Coimbatore",
  "private pool farmhouse Coimbatore",
  "family farmhouse Coimbatore",
  "corporate offsite Coimbatore",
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
