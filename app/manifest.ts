import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — ${siteConfig.clanName}`,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fafbfc",
    theme_color: "#03231c",
    lang: "ar",
    dir: "rtl",
    icons: [
      { src: "/HeroImg.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/HeroImg.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
    ],
  };
}
