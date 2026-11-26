import data from "@/content/site.json";

export const site = data;

export function waLink(message) {
  const text = encodeURIComponent(message || data.contact.defaultMessage);
  return `https://wa.me/${data.contact.whatsapp}?text=${text}`;
}

export function absoluteUrl(path = "/") {
  return new URL(path, data.site.url).toString();
}

/** Atributos que el fondo artístico lee de cada sección. */
export function bgAttrs(section) {
  const bg = section?.bg || {};
  return {
    "data-bg": "",
    "data-bg-c1": bg.c1,
    "data-bg-c2": bg.c2,
    "data-bg-object": bg.object,
    "data-index-label": section?.indexLabel,
  };
}

export function socialLinks() {
  const c = data.contact;
  return [
    c.instagram && { name: "Instagram", url: c.instagram },
    c.tiktok && { name: "TikTok", url: c.tiktok },
    c.facebook && { name: "Facebook", url: c.facebook },
    c.linkedin && { name: "LinkedIn", url: c.linkedin },
  ].filter(Boolean);
}
