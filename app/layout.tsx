import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { BUSINESS } from "@/lib/farmstay";
import { DEFAULT_OG_IMAGE, SITE_KEYWORDS, SITE_URL } from "@/lib/seo";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const defaultTitle =
  "Aishwaryam Farmstay | Resort Luxury in Nature, Coimbatore";
const defaultDescription =
  "Tired of city noise? Come feel nature again at Aishwaryam Farmstay in Semmedu, Coimbatore. Private swimming pool, vast green lawns, outdoor dining, and stays from ₹15,000 (Sun–Thu), ₹20,000 (Fri), and ₹25,000 (Sat).";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: `%s | ${BUSINESS.name}`,
  },
  description: defaultDescription,
  applicationName: BUSINESS.name,
  keywords: SITE_KEYWORDS,
  authors: [{ name: BUSINESS.name }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  category: "Travel & Hospitality",
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Semmedu, Coimbatore",
    "geo.position": "10.97;76.74",
    ICBM: "10.97, 76.74",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: BUSINESS.name,
    title: defaultTitle,
    description: defaultDescription,
    countryName: "India",
    phoneNumbers: [
      BUSINESS.primaryPhoneDisplay,
      BUSINESS.secondaryPhoneDisplay,
    ],
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: DEFAULT_OG_IMAGE.url,
        alt: DEFAULT_OG_IMAGE.alt,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#1E3A2B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#F5EEDD] text-[#1E3A2B] font-sans selection:bg-[#1E3A2B] selection:text-[#F5EEDD]">
        {children}
      </body>
    </html>
  );
}
