"use client";
import { useEffect, useState } from "react";
import { site, waLink } from "@/lib/site";
import "./Header.css";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let last = false;
    const onScroll = () => {
      const next = window.scrollY > 40;
      if (next !== last) { last = next; setScrolled(next); }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const lenis = window.__lenis;
    if (lenis) open ? lenis.stop() : lenis.start();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""} ${open ? "nav--open" : ""}`}>
      <div className="nav__bar">
        <a className="nav__logo" href="/" aria-label={`${site.site.name}, inicio`}>
          <img
            className="nav__logo-img nav__logo-img--dark"
            src={site.brand.logoDark}
            alt=""
            aria-hidden="true"
            width={site.brand.logoWidth}
            height={site.brand.logoHeight}
            decoding="async"
          />
          <img
            className="nav__logo-img nav__logo-img--light"
            src={site.brand.logo}
            alt={site.brand.logoAlt}
            width={site.brand.logoWidth}
            height={site.brand.logoHeight}
            decoding="async"
            fetchPriority="high"
          />
        </a>

        <nav className="nav__links" aria-label="Principal">
          {site.nav.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>

        <a className="btn nav__cta" href={waLink(site.contact.defaultMessage)} target="_blank" rel="noopener">
          {site.ctas.talk}
        </a>

        <button
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav__toggle-label" aria-hidden="true">{open ? "Cerrar" : "Menú"}</span>
          <span className="nav__toggle-icon" aria-hidden="true"><i /><i /></span>
        </button>
      </div>

      {/* Menú móvil: panel menta que se abre en círculo desde el botón */}
      <div id="menu-movil" className="menu" aria-hidden={!open} inert={!open}>
        <nav className="menu__nav" aria-label="Menú">
          <ul>
            {site.nav.map((l, i) => (
              <li key={l.href} style={{ "--i": i }}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  <span className="menu__label">{l.label}</span>
                  {l.desc ? <span className="menu__desc">{l.desc}</span> : null}
                  <span className="menu__arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" /></svg>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="menu__card" style={{ "--i": site.nav.length }}>
          <p className="menu__card-title">¿Tu marca tiene algo que decir?</p>
          <a className="menu__wa" href={waLink(site.contact.defaultMessage)} target="_blank" rel="noopener" onClick={() => setOpen(false)}>
            <span>{site.ctas.talk} por WhatsApp</span>
            <span className="menu__wa-num">{site.contact.whatsappDisplay}</span>
          </a>
        </div>

        <p className="menu__footer" aria-hidden="true">{site.footer.line}</p>
      </div>
    </header>
  );
}
