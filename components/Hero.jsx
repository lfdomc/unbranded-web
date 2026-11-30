"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { site, waLink, bgAttrs } from "@/lib/site";
import "./Hero.css";

const h = site.hero;

/** Posición de un elemento relativa a `root`, ignorando transforms (offset chain). */
function offsetIn(el, root) {
  let x = 0;
  let y = 0;
  let node = el;
  while (node && node !== root) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent;
  }
  return { x, y };
}

/** Generador pseudoaleatorio determinista: el scrub puede ir y volver sin saltos. */
function seeded(seed) {
  let s = seed;
  return (min, max) => {
    s = (s * 16807) % 2147483647;
    return min + ((s - 1) / 2147483646) * (max - min);
  };
}

/**
 * Hero fijado. Al hacer scroll las letras de "Unbranded Unmatched." se
 * desarman y, con esas mismas piezas, se arma cada pilar de la marca:
 * Estrategia → Creatividad → Performance → Intelligence.
 */
export default function Hero() {
  const ref = useRef(null);
  let n = 0;
  const titleChars = h.titleLines.flatMap((line, li) =>
    Array.from(line.replace(/ /g, "")).map((ch) => ({ ch, accent: li === 1 }))
  );
  // Móvil: dos pilares por paso (menos pasos, menos tiempo fijado).
  const pillarPairs = h.pillars.reduce((acc, p, i) => (i % 2 ? acc[acc.length - 1].push(p) : acc.push([p]), acc), []);
  const maxPair = Math.max(...pillarPairs.map((pr) => pr.join("").length));
  // Piezas extra (aparecen dentro de la dispersión) si dos palabras usan más letras que el nombre.
  const extraPieces = Math.max(0, maxPair - titleChars.length);

  useEffect(() => {
    const el = ref.current;
    const mm = gsap.matchMedia();

    // Escritorio y móvil: en móvil el tramo fijo es más corto y las letras viajan menos.
    mm.add({ desk: "(prefers-reduced-motion: no-preference) and (min-width: 768px)", mob: "(prefers-reduced-motion: no-preference) and (max-width: 767px)" }, (mctx) => {
      const isMob = mctx.conditions.mob;
      const title = el.querySelector(".hero__title");
      const real = gsap.utils.toArray(".hero__char", el);
      const morph = gsap.utils.toArray(".hero__mchar", el);
      const words = gsap.utils.toArray(isMob ? ".hero__stage-pair" : ".hero__stage-word", el).map((w) =>
        Array.from(w.querySelectorAll(".hero__tchar"))
      );
      const nReal = real.length;
      const layer = el.querySelector(".hero__morph");
      el.classList.add("is-morph");

      // Medidas (se recalculan en cada refresh de ScrollTrigger).
      const m = { base: 0, start: [], targets: [], scales: [] };
      const measure = () => {
        const fs = parseFloat(getComputedStyle(title).fontSize);
        m.base = fs;
        layer.style.fontSize = `${fs}px`;
        const starts = real.map((c) => offsetIn(c, el));
        const mid = starts[Math.floor(starts.length / 2)];
        m.start = morph.map((_, i) => starts[i] || mid);
        m.targets = words.map((chars) => chars.map((c) => offsetIn(c, el)));
        m.scales = words.map((chars) => (chars[0] ? parseFloat(getComputedStyle(chars[0]).fontSize) / fs : 1));
      };
      measure();
      ScrollTrigger.addEventListener("refreshInit", measure);

      const W = () => window.innerWidth;
      const H = () => window.innerHeight;
      const scatter = (phase) => {
        const r = seeded(97 + phase * 131);
        const pts = morph.map(() => ({
          x: r(0.04, isMob ? 0.82 : 0.9), y: r(0.14, 0.82), rot: r(-120, 120), rx: r(-70, 70), s: r(0.45, isMob ? 1.1 : 1.25),
        }));
        return {
          x: (i) => pts[i].x * W(),
          y: (i) => pts[i].y * H(),
          rotation: (i) => pts[i].rot,
          rotationX: (i) => pts[i].rx,
          scale: (i) => pts[i].s,
          opacity: 0.55,
          filter: "blur(5px)",
        };
      };

      gsap.set(morph, {
        x: (i) => m.start[i].x,
        y: (i) => m.start[i].y,
        transformOrigin: "0% 0%",
      });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: isMob ? "+=150%" : "+=320%",
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // 0. Las piezas reemplazan al título real (idénticas en posición).
      tl.set(title, { autoAlpha: 0 }, 0.001).set(layer, { autoAlpha: 1 }, 0.001);

      // 1. El nombre se desarma.
      tl.fromTo(
        morph,
        { x: (i) => m.start[i].x, y: (i) => m.start[i].y, rotation: 0, rotationX: 0, scale: 1, opacity: (i) => (i < nReal ? 1 : 0), filter: "blur(0px)" },
        { ...scatter(0), duration: 1, stagger: { each: 0.01, from: "center" } },
        0.01
      )
        .fromTo([".hero__kicker", ".hero__sub", ".hero__ctas", ".hero__aside"], { opacity: 1, y: 0 }, { opacity: 0, y: -40, duration: 0.5, stagger: 0.05 }, 0)
        .fromTo(".art__ring", { scale: 1, rotationX: 8, rotationZ: 0, opacity: 1 }, { scale: 1.6, rotationX: 62, rotationZ: 40, opacity: 0.3, duration: 3 }, 0)
        .fromTo(".art__stage", { xPercent: -50, yPercent: -50 }, { xPercent: -72, yPercent: -50, duration: 3 }, 0);

      // 2. Con esas mismas piezas se arma cada palabra, y se vuelve a desarmar.
      words.forEach((chars, k) => {
        const at = 1.15 + k * 2;
        const word = chars.map((c) => c.textContent);
        // Patrón del logo: primera palabra en blanco, segunda en menta.
        // En móvil (pares) la segunda línea va en menta; en escritorio se alternan las palabras.
        const firstLen = isMob ? words[k][0].parentElement.textContent.length : word.length;
        morph.forEach((span, i) => {
          if (i < word.length) {
            const accent = isMob ? i >= firstLen : k % 2 === 1;
            tl.set(span, { textContent: word[i], color: accent ? "var(--c-accent)" : "var(--c-ink)" }, at - 0.02);
          }
        });
        const used = morph.slice(0, word.length);
        const spare = morph.slice(word.length);
        tl.to(used, {
          x: (i) => m.targets[k][i].x,
          y: (i) => m.targets[k][i].y,
          scale: () => m.scales[k],
          rotation: 0,
          rotationX: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.8,
          ease: "power3.out",
          stagger: { each: 0.025, from: "random" },
        }, at);
        if (spare.length) tl.to(spare, { opacity: 0.12, duration: 0.4 }, at);
        if (k < words.length - 1) {
          tl.to(morph, { ...scatter(k + 1), duration: 0.75, ease: "power2.in", stagger: { each: 0.012, from: "edges" } }, at + 1.2);
        }
      });
      tl.fromTo(".hero__stage-line", { scaleX: 0 }, { scaleX: 1, duration: 2 * words.length - 0.8 }, 1.15)
        .to(morph.slice(words.at(-1).length), { opacity: 0, duration: 0.3 })
        .to({}, { duration: 0.5 });

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", measure);
        el.classList.remove("is-morph");
        gsap.set([".art__ring", ".art__stage"], { clearProps: "transform,opacity" });
        gsap.set(title, { clearProps: "opacity,visibility" });
        morph.forEach((span, i) => {
          span.textContent = titleChars[i] ? titleChars[i].ch : "";
          span.style.color = titleChars[i]?.accent ? "var(--c-accent)" : "";
        });
      };
    });
    return () => mm.revert();
  }, []);

  const splitLine = (line, li) => (
    <span className="hero__line" key={li} aria-hidden="true">
      {line.split(" ").map((word, wi) => (
        <span className="hero__word" key={wi}>
          {Array.from(word).map((ch, ci) => (
            <span className="hero__char" key={ci} style={{ "--i": n++ }}>{ch}</span>
          ))}
        </span>
      ))}
    </span>
  );

  return (
    <section ref={ref} id={h.id} className="hero" {...bgAttrs(h)}>
      <div className="hero__inner">
        <h1 className="hero__h1">
          <span className="hero__kicker">{h.kicker}</span>
          <span className="sr-only">{h.titleLines.join(" ")}</span>
          <span className="hero__title display">{h.titleLines.map(splitLine)}</span>
        </h1>

        <p className="hero__sub lead">{h.subtitle}</p>

        <div className="hero__ctas">
          <a className="btn" href={waLink(h.waMessage)} target="_blank" rel="noopener">{site.ctas.talk}</a>
          <a className="btn btn--ghost" href="#proyectos">{site.ctas.seeProjects}</a>
        </div>

        <aside className="hero__aside">
          <p>{h.aside}</p>
          <ul aria-label="Pilares">
            {h.pillars.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </aside>
      </div>

      {/* Plantillas invisibles: dan la posición final de cada letra de cada pilar. */}
      <div className="hero__stage" aria-hidden="true">
        {h.pillars.map((p) => (
          <span className="hero__stage-word display" key={p}>
            {Array.from(p.toUpperCase()).map((ch, i) => <span className="hero__tchar" key={i}>{ch}</span>)}
          </span>
        ))}
        {pillarPairs.map((pr) => (
          <span className="hero__stage-pair display" key={pr.join("-")}>
            {pr.map((p) => (
              <span className="hero__pair-line" key={p}>
                {Array.from(p.toUpperCase()).map((ch, i) => <span className="hero__tchar" key={i}>{ch}</span>)}
              </span>
            ))}
          </span>
        ))}
      </div>

      {/* Piezas móviles: las letras del nombre que viajan y forman cada palabra. */}
      <div className="hero__morph display" aria-hidden="true">
        {titleChars.map((c, i) => (
          <span className="hero__mchar" key={i} style={{ color: c.accent ? "var(--c-accent)" : undefined }}>{c.ch}</span>
        ))}
        {Array.from({ length: extraPieces }).map((_, i) => (
          <span className="hero__mchar" key={`x${i}`} />
        ))}
        <span className="hero__stage-line" />
      </div>
    </section>
  );
}
