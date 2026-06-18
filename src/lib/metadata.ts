import type { Metadata } from "next";
import { siteConfig } from "@/lib/constants";

export const siteMetadata: Metadata = {
  title: {
    default: `${siteConfig.name} | Luxury Chalet Rentals`,
    template: `%s | ${siteConfig.name}`,
  },
  description: "Luxury chalet rentals with private mountain stays, curated amenities, and booking support.",
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: siteConfig.name,
    description: "Luxury chalet rentals for premium mountain escapes.",
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
  },
};
