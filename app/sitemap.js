import { site, absoluteUrl, regionPath } from "@/lib/site";

export const dynamic = "force-static";

const langs = (path) => {
  const out = {};
  (site.site.hreflang || ["es"]).forEach((l) => { out[l] = absoluteUrl(path); });
  out["x-default"] = absoluteUrl(path);
  return { languages: out };
};

export default function sitemap() {
  const now = new Date();
  const og = [absoluteUrl(site.site.ogImage)];
  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1, alternates: langs("/"), images: og },
    ...site.regions.items.map((r) => ({
      url: absoluteUrl(regionPath(r.slug)),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    })),
    ...site.services.items.map((svc) => ({
      url: absoluteUrl(`/servicios/${svc.slug}/`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: langs(`/servicios/${svc.slug}/`),
    })),
  ];
}
