import Link from "next/link";
import { notFound } from "next/navigation";
import { site, waLink, absoluteUrl, regionPath, languageAlternates } from "@/lib/site";
import { serviceLd, JsonLd } from "@/lib/jsonld";
import Device from "@/components/Device";
import ServiceReveal from "@/components/ServiceReveal";
import Footer from "@/components/Footer";
import "./service.css";
import "../../agencia-marketing/[slug]/region.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return site.services.items.map((s) => ({ slug: s.slug }));
}

function find(slug) {
  return site.services.items.find((s) => s.slug === slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const svc = find(slug);
  if (!svc) return {};
  const path = `/servicios/${svc.slug}/`;
  return {
    title: svc.seoTitle,
    description: svc.seoDescription,
    alternates: { canonical: path, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      url: path,
      title: `${svc.seoTitle} | ${site.site.shortName}`,
      description: svc.seoDescription,
      images: [{ url: absoluteUrl(site.site.ogImage), width: 1200, height: 630, alt: site.site.ogImageAlt }],
    },
    twitter: { card: "summary_large_image", title: svc.seoTitle, description: svc.seoDescription },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const svc = find(slug);
  if (!svc) notFound();
  const others = site.services.items.filter((s) => s.slug !== svc.slug);
  const sectionBg = site.services.bg;

  return (
    <>
      <JsonLd data={serviceLd(svc)} />
      <article
        className="spage"
        id="servicio"
        data-bg=""
        data-bg-c1={sectionBg.c1}
        data-bg-c2={sectionBg.c2}
        data-bg-object={svc.illustration}
      >
        <nav className="spage__crumbs" aria-label="Ruta">
          <ol>
            <li><Link href="/">Inicio</Link></li>
            <li><Link href="/#servicios">Servicios</Link></li>
            <li aria-current="page">{svc.name}</li>
          </ol>
        </nav>

        <ServiceReveal>
          <header className="spage__head">
            <h1 className="spage__title display">{svc.name}</h1>
            <p className="spage__short">{svc.short}</p>
          </header>

          <div className="spage__body">
            <div className="spage__text">
              <p className="lead spage__desc">{svc.description}</p>
              <h2 className="spage__h2">Qué incluye</h2>
              <ul className="spage__list">
                {svc.deliverables.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <a className="btn" href={waLink(svc.waMessage)} target="_blank" rel="noopener">
                {site.ctas.talk}
              </a>
            </div>
            <div className={`spage__ill spage__ill--${svc.device}`}><Device name={svc.device} mode="display" title={`Ilustración: ${svc.name}`} /></div>
          </div>
        </ServiceReveal>

        {svc.audience ? (
          <section className="spage__block" aria-labelledby="para-quien">
            <h2 id="para-quien" className="spage__h2">Para quién es</h2>
            <p className="lead">{svc.audience}</p>
          </section>
        ) : null}

        {svc.faq ? (
          <section className="spage__block" aria-labelledby="faq-svc">
            <h2 id="faq-svc" className="spage__h2">Preguntas sobre {svc.name.toLowerCase()}</h2>
            {svc.faq.map((f) => (
              <details key={f.q} className="region__faq-item">
                <summary><h3>{f.q}</h3></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>
        ) : null}

        <nav className="spage__block" aria-label="Regiones">
          <h2 className="spage__h2">{svc.name} para</h2>
          <ul className="spage__regions">
            {site.regions.items.map((r) => (
              <li key={r.slug}><Link href={regionPath(r.slug)}>{r.name}</Link></li>
            ))}
          </ul>
        </nav>

        <section className="spage__others" aria-labelledby="otros">
          <h2 id="otros" className="spage__h2">Otros servicios</h2>
          <ul>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/servicios/${o.slug}/`}>
                  <span className="display">{o.name}</span>
                  <span className="spage__others-short">{o.short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
      <Footer />
    </>
  );
}
