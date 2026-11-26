"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { site, bgAttrs } from "@/lib/site";
import LightFlood from "./LightFlood";
import "./ClientsRing.css";

const cl = site.clients;
const MIN_TILES = 10;

/**
 * Carrusel de clientes como cilindro 3D: gira solo, acelera con la velocidad
 * del scroll y se puede arrastrar. Sin JS o con movimiento reducido es una grilla.
 */
export default function ClientsRing() {
  const ref = useRef(null);
  const reps = Math.max(1, Math.ceil(MIN_TILES / cl.items.length));
  const tiles = Array.from({ length: reps }).flatMap((_, r) => cl.items.map((c) => ({ ...c, dup: r > 0 })));

  useEffect(() => {
    const el = ref.current;
    const stage = el.querySelector(".ring__stage");
    const ring = el.querySelector(".ring__cyl");
    const items = gsap.utils.toArray(".ring__tile", el);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      stage.classList.add("is-3d");
      const N = items.length;
      const layout = () => {
        const w = items[0].offsetWidth;
        const r = Math.round((w / 2) / Math.tan(Math.PI / N) + 24);
        items.forEach((t, i) => { t.style.transform = `rotateY(${(360 / N) * i}deg) translateZ(${r}px)`; });
        gsap.set(ring, { z: -r });
      };
      layout();
      window.addEventListener("resize", layout);

      let angle = 0;
      let boost = 0;
      let dragging = false;
      let lastX = 0;
      let visible = false;
      const base = 0.12;
      const setRot = gsap.quickSetter(ring, "rotationY", "deg");

      const tick = () => {
        if (!visible) return;
        if (!dragging) angle -= base + boost;
        boost *= 0.93;
        setRot(angle);
        // Las caras de frente se iluminan.
        items.forEach((t, i) => {
          const a = ((((360 / N) * i + angle) % 360) + 540) % 360 - 180;
          t.style.opacity = String(0.25 + 0.75 * Math.max(0, Math.cos((a * Math.PI) / 180)));
        });
      };
      gsap.ticker.add(tick);

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => { visible = self.isActive; },
        onUpdate: (self) => { boost = gsap.utils.clamp(-6, 6, self.getVelocity() / 260); },
      });

      const down = (e) => { dragging = true; lastX = e.clientX; stage.setPointerCapture?.(e.pointerId); };
      const move = (e) => {
        if (!dragging) return;
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        angle += dx * 0.25;
        boost = -dx * 0.08;
      };
      const up = () => { dragging = false; };
      stage.addEventListener("pointerdown", down);
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);

      return () => {
        stage.classList.remove("is-3d");
        gsap.ticker.remove(tick);
        st.kill();
        window.removeEventListener("resize", layout);
        stage.removeEventListener("pointerdown", down);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        gsap.set([ring, ...items], { clearProps: "all" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} id={cl.id} className="ring section theme-light is-lit" {...bgAttrs(cl)}>
      <LightFlood side="left" />
      <header className="section__head ring__head">
        <h2 className="section__title display">{cl.title}</h2>
        <p className="lead">{cl.intro}</p>
      </header>

      <div className="ring__stage">
        <ul className="ring__cyl">
          {tiles.map((c, i) => (
            <li className="ring__tile" key={i} aria-hidden={c.dup ? "true" : undefined}>
              {c.logo ? (
                <img src={c.logo} alt={c.dup ? "" : c.name} loading="lazy" />
              ) : (
                <span className="ring__name display">{c.name}</span>
              )}
              {c.note ? <span className="ring__note">{c.note}</span> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
