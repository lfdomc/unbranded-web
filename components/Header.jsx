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
            className="nav__logo-img"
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
          {Array.from({ length: 9 }).map((_, i) => <span key={i} />)}
        </button>
      </div>

      <div id="menu-movil" className="nav__overlay" hidden={!open}>
        <nav aria-label="Menú">
          <ol>
            {site.nav.map((l, i) => (
              <li key={l.href} style={{ "--i": i }}>
                <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
              </li>
            ))}
          </ol>
        </nav>
        <a className="btn" href={waLink(site.contact.defaultMessage)} target="_blank" rel="noopener">
          {site.ctas.talk}
        </a>
      </div>
    </header>
  );
}
