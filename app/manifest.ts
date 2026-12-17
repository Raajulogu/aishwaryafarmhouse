import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/farmstay";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BUSINESS.name} — Coimbatore`,
    short_name: BUSINESS.shortName,
    description:
      "Peaceful, family-friendly farmstay in Coimbatore with private swimming pool, big green lawn, and stays for up to 15 guests.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5EEDD",
    theme_color: "#1E3A2B",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
