"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, strokes, fills } from "@/lib/gsap";
import { site } from "@/lib/site";
import Illustration from "./Illustration";
import "./ArtBackground.css";

/** Objetos que el fondo puede mostrar (los que declaran las secciones en el JSON). */
const OBJECTS = Array.from(
  new Set(
    ["hero", "manifesto", "services", "projects", "intelligence", "clients", "plans", "faq", "closing"]
      .map((k) => site[k]?.bg?.object)
      .filter((o) => o && o !== "none")
  )
);

/**
 * Fondo de museo: campos de color difuminados y, al centro, un objeto del
 * oficio dibujado en línea como escultura de alambre. Gira con el scroll y,
 * al cambiar de sección, se borra y se dibuja el siguiente objeto.
 */
export default function ArtBackground() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    const turn = el.querySelector(".art__turn");
    const fieldA = el.querySelector(".art__field--a");
    const fieldB = el.querySelector(".art__field--b");
    const turns = site.design.motion.silhouetteTurns || 1;
    const objs = Object.fromEntries(
      Array.from(el.querySelectorAll(".art__obj")).map((o) => [o.dataset.obj, o])
    );
    let current = null;
    let mm;
    let raf;

    const show = (name, animate) => {
      const next = name === "none" ? null : objs[name] || objs[OBJECTS[0]];
      if (next === current) return;
      const prev = current;
      current = next;
      if (prev) {
        gsap.to(strokes(prev), { strokeDashoffset: -1, duration: animate ? 0.9 : 0, ease: "power2.in", stagger: 0.03, overwrite: true });
        gsap.to(fills(prev), { scale: 0, transformOrigin: "50% 50%", duration: animate ? 0.4 : 0, overwrite: true });
        gsap.to(prev, { autoAlpha: 0, duration: 0.2, delay: animate ? 0.9 : 0 });
      }
      if (!next) return;
      gsap.set(next, { autoAlpha: 1 });
      gsap.fromTo(strokes(next), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: animate ? 1.8 : 0, ease: "power2.inOut", stagger: 0.08, delay: animate && prev ? 0.5 : 0, overwrite: true });
      gsap.fromTo(fills(next), { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: animate ? 0.6 : 0, delay: animate ? 1.6 : 0, ease: "back.out(2)", overwrite: true });
    };

    const setup = () => {
      mm = gsap.matchMedia();
      const sections = gsap.utils.toArray("[data-bg]");

      const apply = (sec, i, animate) => {
        const { bgC1, bgC2, bgObject } = sec.dataset;
        gsap.to(el, { "--c1": bgC1, "--c2": bgC2, duration: animate ? 1.4 : 0, ease: "power2.inOut", overwrite: "auto" });
        show(bgObject, animate);
        if (animate) {
          const side = i % 2 === 0 ? 1 : -1;
          gsap.to(fieldA, { xPercent: 18 * side, yPercent: -10 * side, duration: 2.4, ease: "sine.inOut", overwrite: "auto" });
          gsap.to(fieldB, { xPercent: -22 * side, yPercent: 12 * side, duration: 2.8, ease: "sine.inOut", overwrite: "auto" });
        }
      };

      Object.values(objs).forEach((o) => gsap.set(o, { autoAlpha: 0 }));
      if (sections[0]) apply(sections[0], 0, false);

      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
        (ctx) => {
          const animate = ctx.conditions.motion;
          sections.forEach((sec, i) => {
            ScrollTrigger.create({
              trigger: sec,
              start: "top 55%",
              end: "bottom 55%",
              refreshPriority: -1,
              onToggle: (self) => self.isActive && apply(sec, i, animate),
            });
          });
          if (animate) {
            gsap.to(turn, {
              rotationY: 360 * turns,
              rotationZ: 12,
              ease: "none",
              scrollTrigger: { trigger: document.documentElement, start: 0, end: "max", scrub: 1.2, refreshPriority: -1 },
            });
          }
        }
      );
    };

    raf = requestAnimationFrame(() => requestAnimationFrame(setup));
    return () => {
      cancelAnimationFrame(raf);
      mm && mm.revert();
    };
  }, []);

  return (
    <div ref={root} className="art" aria-hidden="true">
      <div className="art__field art__field--a" />
      <div className="art__field art__field--b" />
      <div className="art__stage">
        <div className="art__ring" />
        <div className="art__glow" />
        <div className="art__turn">
          {OBJECTS.map((name) => (
            <div className="art__obj" data-obj={name} key={name}>
              <Illustration name={name} />
            </div>
          ))}
        </div>
      </div>
      <div className="art__lines">
        <span /><span /><span /><span /><span />
      </div>
      <div className="art__grain" />
      <div className="art__vignette" />
    </div>
  );
}
