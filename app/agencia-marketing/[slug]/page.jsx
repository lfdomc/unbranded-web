import Link from "next/link";
import { notFound } from "next/navigation";
import { site, waLink, absoluteUrl, regionPath } from "@/lib/site";
import { regionLd, JsonLd } from "@/lib/jsonld";
import Footer from "@/components/Footer";
import "../../servicios/[slug]/service.css";
import "./region.css";

export const dynamicParams = false;

const regions = site.regions.items;
const find = (slug) => regions.find((r) => r.slug === slug);

export function generateStaticParams() {
  return regions.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const r = find(slug);
  if (!r) return {};
  const path = regionPath(r.slug);
  return {
    title: r.seoTitle,
    description: r.seoDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      locale: r.hreflang.replace("-", "_").replace("419", "LA"),
      title: `${r.seoTitle} | ${site.site.shortName}`,
      description: r.seoDescription,
      images: [{ url: absoluteUrl(site.site.ogImage), width: 1200, height: 630, alt: site.site.ogImageAlt }],
    },
    twitter: { card: "summary_large_image", title: r.seoTitle, description: r.seoDescription },
  };
}

export default async function RegionPage({ params }) {
  const { slug } = await params;
  const r = find(slug);
  if (!r) notFound();
  const others = regions.filter((o) => o.slug !== r.slug);
  const bg = site.services.bg;

  return (
    <>
      <JsonLd data={regionLd(r)} />
      <article className="spage region" data-bg="" data-bg-c1={bg.c1} data-bg-c2={bg.c2} data-bg-object="none">
        <nav className="spage__crumbs" aria-label="Ruta">
          <ol>
            <li><Link href="/">Inicio</Link></li>
            <li aria-current="page">{r.name}</li>
          </ol>
        </nav>

        <header className="spage__head">
          <h1 className="spage__title">{r.h1}</h1>
          <p className="spage__short">{r.intro}</p>
          <a className="btn region__cta" href={waLink(`Hola Unbranded, tengo una marca en ${r.name} y quiero hablar.`)} target="_blank" rel="noopener">
            {site.ctas.talk}
          </a>
        </header>

        <section className="region__points" aria-label={`Por qué Unbranded en ${r.name}`}>
          {r.points.map((p) => (
            <div className="region__point" key={p.title}>
              <h2 className="region__point-title">{p.title}</h2>
              <p>{p.text}</p>
            </div>
          ))}
        </section>

        <section className="region__services" aria-labelledby="servicios-region">
          <h2 id="servicios-region" className="spage__h2">Servicios en {r.name}</h2>
          <ul className="region__svc-list">
            {site.services.items.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios/${s.slug}/`}>
                  <span className="region__svc-name">{s.name}</span>
                  <span className="region__svc-short">{s.short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="region__faq" aria-labelledby="faq-region">
          <h2 id="faq-region" className="spage__h2">Preguntas frecuentes</h2>
          {r.faq.map((f) => (
            <details key={f.q} className="region__faq-item">
              <summary><h3>{f.q}</h3></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>

        <nav className="region__others" aria-label="Otras regiones">
          <h2 className="spage__h2">También trabajamos en</h2>
          <ul>
            {others.map((o) => (
              <li key={o.slug}><Link href={regionPath(o.slug)}>{o.seoTitle}</Link></li>
            ))}
          </ul>
        </nav>
      </article>
      <Footer />
    </>
  );
}
