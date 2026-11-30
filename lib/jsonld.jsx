import { site, absoluteUrl, socialLinks, regionPath } from "@/lib/site";

const orgId = absoluteUrl("/#organizacion");

export function organizationLd() {
  const s = site.site;
  const c = site.contact;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": orgId,
        name: s.name,
        alternateName: s.shortName,
        url: s.url,
        logo: absoluteUrl("/icon-512.png"),
        image: absoluteUrl(s.ogImage),
        description: s.description,
        slogan: "Unbranded, Unmatched.",
        areaServed: areaServed(),
        address: { "@type": "PostalAddress", addressCountry: s.foundingCountry },
        foundingLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressCountry: s.foundingCountry } },
        availableLanguage: ["es", "en"],
        priceRange: "$$",
        telephone: `+${c.whatsapp}`,
        ...(c.email ? { email: c.email } : {}),
        sameAs: socialLinks().map((l) => l.url),
        contactPoint: {
          "@type": "ContactPoint",
          telephone: `+${c.whatsapp}`,
          contactType: "sales",
          availableLanguage: ["es", "en"],
          areaServed: (s.countriesServed || []).map((c) => c.code),
          url: `https://wa.me/${c.whatsapp}`,
        },
        knowsAbout: site.services.items.map((i) => i.name),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Planes mensuales",
          itemListElement: site.plans.items.map((p) => ({
            "@type": "Offer",
            name: `Plan ${p.name}`,
            description: p.features.join(". "),
            itemOffered: { "@type": "Service", name: `Plan ${p.name}`, provider: { "@id": orgId } },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#sitio"),
        url: s.url,
        name: s.name,
        inLanguage: s.lang,
        publisher: { "@id": orgId },
      },
    ],
  };
}

function areaServed() {
  const list = (site.site.countriesServed || []).map((c) => ({ "@type": "Country", name: c.name, identifier: c.code }));
  return [...list, { "@type": "Place", name: "Latinoamérica" }];
}

function faqLd(items) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function regionLd(region) {
  const url = absoluteUrl(regionPath(region.slug));
  const where = region.country === "419"
    ? { "@type": "Place", name: region.name }
    : { "@type": "Country", name: region.name, identifier: region.country };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#pagina`,
        url,
        name: region.seoTitle,
        description: region.seoDescription,
        inLanguage: region.hreflang,
        isPartOf: { "@id": absoluteUrl("/#sitio") },
        about: { "@id": orgId },
      },
      {
        "@type": "Service",
        name: `Marketing digital en ${region.name}`,
        serviceType: "Agencia de marketing digital",
        provider: { "@id": orgId },
        areaServed: where,
        availableLanguage: "es",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios",
          itemListElement: site.services.items.map((svc) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: svc.name, url: absoluteUrl(`/servicios/${svc.slug}/`) },
          })),
        },
      },
      faqLd(region.faq),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: region.name, item: url },
        ],
      },
    ],
  };
}

export function homeLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "Servicios",
        itemListElement: site.services.items.map((svc, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: absoluteUrl(`/servicios/${svc.slug}/`),
          name: svc.name,
        })),
      },
      faqLd(site.faq.items),
    ],
  };
}

export function serviceLd(svc) {
  const url = absoluteUrl(`/servicios/${svc.slug}/`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#servicio`,
        name: svc.name,
        serviceType: svc.name,
        description: svc.description,
        url,
        provider: { "@id": orgId },
        areaServed: areaServed(),
        ...(svc.audience ? { audience: { "@type": "Audience", audienceType: svc.audience } } : {}),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `Entregables de ${svc.name}`,
          itemListElement: svc.deliverables.map((d) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: d },
          })),
        },
      },
      ...(svc.faq ? [faqLd(svc.faq)] : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Servicios", item: absoluteUrl("/#servicios") },
          { "@type": "ListItem", position: 3, name: svc.name, item: url },
        ],
      },
    ],
  };
}

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
