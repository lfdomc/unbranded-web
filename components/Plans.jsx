"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { site, waLink, bgAttrs } from "@/lib/site";
import PlanScene from "./PlanScene";
import "./Plans.css";

const pl = site.plans;

/** Planes apilados: cada lámina se fija y la anterior retrocede suavemente. */
export default function Plans() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 900px)", () => {
      const cards = gsap.utils.toArray(".plan", el);
      cards.forEach((c, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const st = { trigger: next, start: "top 70%", end: "top 15%", scrub: 0.6 };
        gsap.to(c.querySelector(".plan__sheet"), { scale: 0.95, yPercent: -2, ease: "none", scrollTrigger: st });
        gsap.to(c.querySelector(".plan__shade"), { opacity: 0.35, ease: "none", scrollTrigger: { ...st } });
      });
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray(".plan", el).forEach((card) => {
        const scene = card.querySelectorAll(".ps > *");
        gsap.fromTo(scene, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.12,
          scrollTrigger: { trigger: card, start: "top 75%" },
        });
        const n = card.querySelector(".plan__count");
        const obj = { v: 0 };
        gsap.to(obj, {
          v: Number(n.dataset.value),
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: card, start: "top 75%" },
          onUpdate: () => { n.textContent = String(Math.round(obj.v)); },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} id={pl.id} className="plans section" {...bgAttrs(pl)}>
      <header className="section__head">
        <h2 className="section__title display">{pl.title}</h2>
        <p className="lead">{pl.intro}</p>
      </header>

      <div className="plans__stack">
        {pl.items.map((p, i) => (
          <article className="plan" key={p.name} style={{ "--i": i }} aria-labelledby={`plan-${i}`}>
            <div className="plan__sheet">
              <div className="plan__info">
                {p.badge ? <p className="plan__badge">{p.badge}</p> : null}
                <h3 id={`plan-${i}`} className="plan__name display">{p.name}</h3>
                <p className="plan__pitch">{p.pitch}</p>
                <ul className="plan__features">
                  {p.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <a className="btn" href={waLink(p.waMessage)} target="_blank" rel="noopener">
                  {site.ctas.quotePlan}<span className="sr-only"> {p.name}</span>
                </a>
              </div>

              <div className="plan__art" aria-hidden="true">
                <PlanScene name={p.scene} />
                <p className="plan__stat">
                  <span className="plan__count display" data-value={p.posts}>{p.posts}</span>
                  <span className="plan__stat-label">publicaciones al mes</span>
                </p>
              </div>
              <span className="plan__shade" aria-hidden="true" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
