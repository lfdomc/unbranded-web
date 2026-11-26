"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { site, waLink, bgAttrs } from "@/lib/site";
import Device, { GEOMETRY } from "./Device";
import "./Closing.css";

const c = site.closing;

/** Cierre: un micrófono de estudio "habla": de su rejilla sale un globo que crece hasta cubrir la pantalla y aparece la voz de la marca. */
export default function Closing() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      el.classList.add("is-anim");
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "+=140%", pin: true, scrub: 0.8 },
      });
      const disc = el.querySelector(".closing__disc");
      const mic = el.querySelector(".closing__mic svg");
      const { win } = GEOMETRY.mic;
      const [mvw, mvh] = GEOMETRY.mic.vb;
      const waves = el.querySelectorAll(".closing__wave");
      const st = { p: 0 };
      const render = () => {
        const r = el.getBoundingClientRect();
        const c = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        const b = mic.getBoundingClientRect();
        const from = { x: b.left + (win.cx / mvw) * b.width, y: b.top + (win.cy / mvh) * b.height };
        const k = st.p;
        const scale = 0.015 + (1 - 0.015) * k * k;
        const x = (from.x - c.x) * (1 - k);
        const y = (from.y - c.y) * (1 - k);
        disc.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(4)}) rotate(${(-10 * (1 - k)).toFixed(2)}deg)`;
        disc.style.opacity = k > 0 ? "1" : "0";
      };
      render();
      tl.fromTo(waves, { scale: 0.4 }, { scale: 2.4, duration: 0.45, stagger: 0.12 }, 0)
        .fromTo(waves, { opacity: 0 }, { opacity: 0.9, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.12 }, 0)
        .fromTo(".closing__mic", { y: 40, opacity: 0.6 }, { y: 0, opacity: 1, duration: 0.3 }, 0)
        .fromTo(st, { p: 0 }, { p: 1, duration: 1, ease: "power1.in", onUpdate: render }, 0.15)
        .fromTo(".closing__tail", { opacity: 1 }, { opacity: 0, duration: 0.3 }, 0.85)
        .fromTo(".closing__line-inner", { yPercent: 110 }, { yPercent: 0, stagger: 0.2, duration: 0.5 }, 0.8)
        .fromTo(".closing__cta", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3 }, 1.35)
        .to({}, { duration: 0.3 });
      return () => {
        el.classList.remove("is-anim");
        disc.removeAttribute("style");
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} id={c.id} className="closing" {...bgAttrs(c)}>
      <div className="closing__mic" aria-hidden="true">
        <span className="closing__wave" />
        <span className="closing__wave" />
        <span className="closing__wave" />
        <Device name="mic" mode="display" />
      </div>
      <span className="closing__disc" aria-hidden><span className="closing__tail" /></span>
      <div className="closing__inner">
        <h2 className="closing__title display">
          {c.titleLines.map((l, i) => (
            <span className="closing__line" key={i}>
              <span className="closing__line-inner">{l}</span>
            </span>
          ))}
        </h2>
        <div className="closing__cta">
          <a className="btn btn--dark" href={waLink(c.waMessage)} target="_blank" rel="noopener">
            {site.ctas.talk}
          </a>
          <a className="closing__phone" href={waLink(c.waMessage)} target="_blank" rel="noopener">
            WhatsApp {site.contact.whatsappDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
