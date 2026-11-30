import Link from "next/link";
import { site, waLink, socialLinks, regionPath } from "@/lib/site";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  const social = socialLinks();
  return (
    <footer className="foot">
      <div className="foot__grid">
        <p className="foot__line display">{site.footer.line}</p>

        <nav className="foot__col" aria-label="Servicios">
          <h2 className="foot__h">Servicios</h2>
          <ul>
            {site.services.items.map((s) => (
              <li key={s.slug}><Link href={`/servicios/${s.slug}/`}>{s.name}</Link></li>
            ))}
          </ul>
        </nav>

        <nav className="foot__col" aria-label="Regiones">
          <h2 className="foot__h">Dónde trabajamos</h2>
          <ul>
            {site.regions.items.map((r) => (
              <li key={r.slug}><Link href={regionPath(r.slug)}>{r.seoTitle}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="foot__col">
          <h2 className="foot__h">Contacto</h2>
          <ul>
            <li><a href={waLink(site.contact.defaultMessage)} target="_blank" rel="noopener">WhatsApp {site.contact.whatsappDisplay}</a></li>
            {site.contact.email ? <li><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li> : null}
            {social.map((s) => (
              <li key={s.name}><a href={s.url} target="_blank" rel="noopener me">{s.name}</a></li>
            ))}
            <li>{site.site.areaServed.join(" · ")}</li>
          </ul>
        </div>
      </div>

      <p className="foot__word display" aria-hidden="true">Unbranded</p>

      <div className="foot__base">
        <span>© {year} {site.site.name}</span>
        <a href={site.footer.creditUrl} target="_blank" rel="noopener">{site.footer.credit}</a>
      </div>
    </footer>
  );
}
