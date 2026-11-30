"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { site, waLink, bgAttrs } from "@/lib/site";
import Scene from "./Scene";
import LightFlood from "./LightFlood";
import "./Projects.css";

const pr = site.projects;

/** Galería horizontal: cada obra se revela por un corte vertical que se abre. */
export default function Projects() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 900px)", () => {
      const wrap = el.querySelector(".proj__wrap");
      const track = el.querySelector(".proj__track");
      wrap.classList.add("is-pinned");
      const dist = () => track.scrollWidth - window.innerWidth;

      const scroller = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      gsap.utils.toArray(".proj__card", el).forEach((card) => {
        const media = card.querySelector(".proj__media");
        const img = card.querySelector(".proj__visual");
        const text = card.querySelectorAll(".proj__reveal");
        gsap.fromTo(media, { clipPath: "inset(0% 49.5% 0% 49.5%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: scroller, start: "left 95%", end: "left 35%", scrub: true },
        });
        gsap.fromTo(img, { scale: 1.35, xPercent: 8 }, {
          scale: 1, xPercent: -8, ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: scroller, start: "left right", end: "right left", scrub: true },
        });
        gsap.fromTo(text, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.08, ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: scroller, start: "left 70%", end: "left 40%", scrub: true },
        });
      });

      gsap.to(".proj__progress span", {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: wrap, start: "top top", end: () => `+=${dist()}`, scrub: true },
      });

      return () => wrap.classList.remove("is-pinned");
    });
    // Móvil con movimiento: la sección se fija y el scroll vertical desliza
    // las fichas a la derecha; al llegar a la última, sigue bajando.
    mm.add("(prefers-reduced-motion: no-preference) and (max-width: 899px)", () => {
      gsap.set(el.querySelectorAll(".proj__reveal, .proj__media, .proj__visual, .proj__track"), { clearProps: "all" });
      const wrap = el.querySelector(".proj__wrap");
      const track = el.querySelector(".proj__track");
      const cards = gsap.utils.toArray(".proj__card", el);
      wrap.classList.add("is-pinned-m");
      const dist = () => Math.max(0, track.scrollWidth - wrap.clientWidth);
      const tilt = () => {
        const center = window.innerWidth / 2;
        cards.forEach((c) => {
          const r = c.getBoundingClientRect();
          const d = (r.left + r.width / 2 - center) / r.width;
          const a = Math.min(1, Math.abs(d));
          c.style.transform = `rotate(${(d * -6).toFixed(2)}deg) scale(${(1 - a * 0.12).toFixed(3)}) translateY(${(a * 20).toFixed(1)}px)`;
        });
      };
      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => `+=${dist() * 1.15}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: tilt,
          onRefresh: tilt,
        },
        onUpdate: tilt,
      });
      cards.forEach((card) => {
        gsap.fromTo(card.querySelector(".proj__media"), { clipPath: "inset(0% 49% 0% 49% round 12px)" }, {
          clipPath: "inset(0% 0% 0% 0% round 12px)", ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 100%", end: "left 35%", scrub: true },
        });
        gsap.fromTo(card.querySelector(".proj__visual"), { scale: 1.3 }, {
          scale: 1, ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
        });
        gsap.fromTo(card.querySelectorAll(".proj__reveal"), { y: 30, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.1, ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 80%", end: "left 40%", scrub: true },
        });
      });
      gsap.to(el.querySelector(".proj__progress span"), {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: wrap, start: "top top", end: () => `+=${dist() * 1.15}`, scrub: true },
      });
      tilt();
      return () => {
        wrap.classList.remove("is-pinned-m");
        cards.forEach((c) => { c.style.transform = ""; });
      };
    });

    // Móvil con movimiento reducido: mazo deslizable con el dedo.
    mm.add("(prefers-reduced-motion: reduce) and (max-width: 899px)", () => {
      el.querySelector(".proj__track").classList.add("is-deck");
      return () => el.querySelector(".proj__track").classList.remove("is-deck");
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} id={pr.id} className="proj" {...bgAttrs(pr)}>
      <div className="proj__wrap theme-light is-lit">
        <LightFlood side="right" />
        <div className="proj__track">
          <header className="proj__head">
            <h2 className="section__title display">{pr.title}</h2>
            <p className="lead">{pr.intro}</p>
          </header>

          {pr.items.map((p) => (
            <article className={`proj__card ${p.isCta ? "proj__card--cta" : ""}`} key={p.slug}>
              <div className="proj__media">
                {p.image ? (
                  <img className="proj__visual" src={p.image} alt={p.imageAlt} loading="lazy" decoding="async" width="1600" height="1100" />
                ) : (
                  <div className={`proj__visual proj__art proj__art--${p.illustration}`} role="img" aria-label={p.imageAlt}>
                    <Scene name={p.illustration} />
                  </div>
                )}
              </div>
              <div className="proj__body">
                <p className="proj__client proj__reveal">{p.client}</p>
                <h3 className="proj__title display proj__reveal">{p.title}</h3>
                <p className="proj__summary proj__reveal">{p.summary}</p>
                <ul className="proj__tags proj__reveal">
                  {p.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
                {p.isCta ? (
                  <a className="btn proj__reveal" href={waLink(site.contact.defaultMessage)} target="_blank" rel="noopener">
                    {site.ctas.talk}
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
        <div className="proj__progress" aria-hidden><span /></div>
        <div className="proj__dots" role="group" aria-label="Elegir proyecto">
          {pr.items.map((p, i) => (
            <button type="button" className="proj__dot" key={p.slug} aria-label={`Ver ${p.client}`} />
          ))}
          <span className="proj__hint" aria-hidden="true">Deslizá</span>
        </div>
      </div>
    </section>
  );
}
