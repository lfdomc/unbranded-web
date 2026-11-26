import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest() {
  return {
    name: site.site.name,
    short_name: site.site.shortName,
    description: site.site.description,
    start_url: "/",
    display: "standalone",
    background_color: site.site.themeColor,
    theme_color: site.site.themeColor,
    lang: site.site.lang,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
