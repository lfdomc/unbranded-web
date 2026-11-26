"use client";
import { useEffect, useRef } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import Device, { GEOMETRY } from "./Device";
import "./LightFlood.css";

/**
 * Cambio de fondo oscuro → claro. Un foco de estudio colgado arriba se
 * enciende y su luz inunda la sección desde el lente. La sección contenedora
 * lleva la clase "theme-light"; "is-lit" activa la paleta clara.
 * Sin JS la sección ya se ve clara (estado final).
 */
export default function LightFlood({ side = "right" }) {
  const ref = useRef(null);

  useEffect(() => {
    const host = ref.current;
    const scope = host.parentElement; // elemento que recibe el tema (sección o capa fijada)
    const section = host.closest("section");
    const flood = host.querySelector(".flood__light");
    const lamp = host.querySelector(".dev__lamp");
    const beam = host.querySelector(".flood__beam");
    const spot = host.querySelector(".flood__spot");
    const win = GEOMETRY.spotlight.win;
    const [vw, vh] = GEOMETRY.spotlight.vb;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;

    const origin = () => {
      const r = spot.getBoundingClientRect();
      const f = host.getBoundingClientRect();
      return { x: r.left - f.left + (win.cx / vw) * r.width, y: r.top - f.top + (win.cy / vh) * r.height };
    };

    const render = (p) => {
      const on = Math.min(1, p / 0.25);
      const g = Math.max(0, Math.min(1, (p - 0.2) / 0.75));
      const eased = g * g * (3 - 2 * g);
      const o = origin();
      const max = Math.hypot(Math.max(o.x, host.offsetWidth - o.x), Math.max(o.y, host.offsetHeight - o.y)) + 20;
      flood.style.clipPath = `circle(${(eased * max).toFixed(1)}px at ${o.x.toFixed(1)}px ${o.y.toFixed(1)}px)`;
      lamp.style.opacity = String(on);
      beam.style.opacity = String(on * (1 - eased) * 0.9);
      scope.classList.toggle("is-lit", eased > 0.55);
    };

    scope.classList.remove("is-lit");
    render(0);
    const st = ScrollTrigger.create({
      trigger: section,
      start: "top 85%",
      end: "top 5%",
      scrub: true,
      onUpdate: (self) => render(self.progress),
      onRefresh: (self) => render(self.progress),
    });
    return () => {
      st.kill();
      scope.classList.add("is-lit");
      flood.style.clipPath = "";
      lamp.style.opacity = "";
      beam.style.opacity = "";
    };
  }, []);

  return (
    <div ref={ref} className={`flood flood--${side}`} aria-hidden="true">
      <div className="flood__light" />
      <div className="flood__beam" />
      <div className="flood__spot">
        <Device name="spotlight" mode="display" />
      </div>
    </div>
  );
}
