"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { site, bgAttrs } from "@/lib/site";
import "./Manifesto.css";

const m = site.manifesto;
const BARS = 96;

/** Amplitud determinista de cada barra (forma de voz: más fuerte al centro). */
const amp = Array.from({ length: BARS }, (_, i) => {
  const x = i / (BARS - 1);
  const env = Math.sin(Math.PI * x) ** 1.4;
  const wobble = 0.55 + 0.45 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.43));
  return Math.max(0.06, env * wobble);
});

/**
 * Manifiesto: "una marca sin voz…". Detrás del texto, una onda de voz que
 * empieza plana y gana fuerza a medida que cada palabra sube desde la nada.
 */
export default function Manifesto() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const mm = gsap.matchMedia();
    mm.add(
      {
        desk: "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
        mob: "(prefers-reduced-motion: no-preference) and (max-width: 767px)",
      },
      (ctx) => {
        const words = gsap.utils.toArray(".manifesto__wi", el);
        const bars = gsap.utils.toArray(".voice__bar", el);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: ctx.conditions.desk
            ? { trigger: el, start: "top top", end: "+=160%", pin: true, scrub: 0.6 }
            : { trigger: el, start: "top 75%", end: "bottom 60%", scrub: 0.6 },
        });
        tl.fromTo(bars, { scaleY: 0.03 }, { scaleY: (i) => amp[i], duration: 0.9, stagger: { each: 0.004, from: "center" } }, 0.1)
          .fromTo(".voice", { opacity: 0.35 }, { opacity: 1, duration: 0.9 }, 0.1)
          .fromTo(words, { yPercent: 115, rotation: 6, opacity: 0 }, { yPercent: 0, rotation: 0, opacity: 1, stagger: 0.06, duration: 0.35, ease: "power3.out" }, 0.15)
          .fromTo(".manifesto__sign", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.3 }, ">-0.1");

        // La voz "respira" solo mientras la sección está en pantalla.
        const breathe = gsap.to(".voice__wave", {
          scaleY: 1.12, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true,
        });
        const watch = gsap.timeline({
          scrollTrigger: {
            trigger: el, start: "top bottom", end: "bottom top",
            onToggle: (self) => (self.isActive ? breathe.play() : breathe.pause()),
          },
        });
        return () => { breathe.kill(); watch.kill(); };
      }
    );
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} id={m.id} className="manifesto section" {...bgAttrs(m)} aria-label="Manifiesto">
      <div className="voice" aria-hidden="true">
        <div className="voice__wave">
          {amp.map((_, i) => <span className="voice__bar" key={i} />)}
        </div>
      </div>
      <div className="manifesto__inner">
        <p className="manifesto__text display">
          {m.text.split(" ").map((w, i) => (
            <span className="manifesto__w" key={i}><span className="manifesto__wi">{w}</span>{" "}</span>
          ))}
        </p>
        <p className="manifesto__sign">{m.signature}</p>
      </div>
    </section>
  );
}
