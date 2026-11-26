import { site, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  const now = new Date();
  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...site.services.items.map((svc) => ({
      url: absoluteUrl(`/servicios/${svc.slug}/`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
  ];
}
