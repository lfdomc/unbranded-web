"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { site, waLink, bgAttrs } from "@/lib/site";
import Device, { GEOMETRY } from "./Device";
import Floaters from "./Floaters";
import "./Services.css";

const sv = site.services;

/* ------------------------------------------------------------------ *
 * Zoom continuo ("infinite zoom")
 * Cada sección vive dentro de la pantalla (o el lente) de un aparato que
 * está en la sección anterior. Acercarse es una transformación uniforme
 * (escala + traslación), así que todo se expresa con afines {a, x, y}:
 *   p → a·p + (x, y)
 * ------------------------------------------------------------------ */
const I = { a: 1, x: 0, y: 0 };
const mul = (m, n) => ({ a: m.a * n.a, x: m.a * n.x + m.x, y: m.a * n.y + m.y });
const css = (m) => `matrix(${m.a},0,0,${m.a},${m.x},${m.y})`;

/** Dónde se ubica el aparato dentro de una sección (columna derecha). */
function placement(name, W, H) {
  const [vw, vh] = GEOMETRY[name].vb;
  const bx = W * 0.56;
  const bw = W * 0.38;
  const by = H * 0.14;
  const bh = H * 0.72;
  const a = Math.min(bw / vw, bh / vh);
  return { a, x: bx + (bw - vw * a) / 2, y: by + (bh - vh * a) / 2 };
}

/** Ventana del aparato en unidades de su viewBox. */
function windowRect(win) {
  return win.type === "circle"
    ? { x: win.cx - win.r, y: win.cy - win.r, w: win.r * 2, h: win.r * 2 }
    : { x: win.x, y: win.y, w: win.w, h: win.h };
}

/**
 * Mapea la sección completa (px) DENTRO de la ventana del aparato (unidades vb),
 * sin recortarla: así el siguiente aparato, que vive en la sección, siempre
 * queda adentro de la pantalla. Lo que sobra de la pantalla es fondo de pantalla.
 */
function fit(name, W, H) {
  const win = GEOMETRY[name].win;
  const r = windowRect(win);
  const k = win.type === "circle"
    ? (0.97 * r.w) / Math.hypot(W, H) // la diagonal de la sección cabe en el lente
    : Math.min(r.w / W, r.h / H) * 0.985;
  return { a: k, x: r.x + r.w / 2 - k * (W / 2), y: r.y + r.h / 2 - k * (H / 2) };
}

const smooth = (v) => v * v * (3 - 2 * v);
const clamp01 = (v) => Math.min(1, Math.max(0, v));

/**
 * Momento firma: la sección siguiente ya está cargada, completa, dentro de la
 * pantalla del aparato (monitor → cámara de cine → celular → televisor → laptop).
 * Hacer scroll acerca la vista hasta entrar en ella; adentro ya espera el
 * siguiente aparato con la siguiente sección, y así continuamente.
 * Sin JS o en móvil son paneles apilados.
 */
export default function Services() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 900px)", () => {
      const stage = el.querySelector(".svc__stage");
      const world = el.querySelector(".svc__world");
      const intro = el.querySelector(".svc__intro");
      const panels = gsap.utils.toArray(".svc__panel", el);
      const portals = gsap.utils.toArray(".svc__portal", el);
      const screens = gsap.utils.toArray(".svc__screen", el);
      const names = panels.map((p) => p.dataset.device);
      const N = panels.length;
      stage.classList.add("is-pinned");

      const hideAll = () => {
        [intro, ...panels, ...portals, ...screens].forEach((n) => { n.style.visibility = "hidden"; });
      };

      const render = (T) => {
        const W = world.offsetWidth;
        const H = world.offsetHeight;
        const k = Math.min(N - 1, Math.floor(T));
        const f = T - k;
        const u = smooth(clamp01((f - 0.15) / 0.7)); // acercamiento
        const e = smooth(clamp01((f - 0.85) / 0.15)); // la ventana se abre a toda la sección

        // B_j: sección j → coordenadas de la sección que la contiene.
        const B = (j) => mul(placement(names[j], W, H), fit(names[j], W, H));
        const Bk = B(k);
        const Z = 1 / Bk.a;
        const z = Math.pow(Z, u);
        const F = { x: (Z * Bk.x) / (Z - 1), y: (Z * Bk.y) / (Z - 1) };
        const Wm = { a: z, x: F.x * (1 - z), y: F.y * (1 - z) };

        hideAll();

        // La sección actual (o la intro) se aleja con la cámara.
        const prev = k === 0 ? intro : panels[k - 1];
        if (u < 1) {
          prev.style.visibility = "visible";
          prev.style.transform = css(Wm);
          prev.style.zIndex = String(3 * k - 1);
        }

        // Cadena: aparato k con la sección k adentro, que contiene al aparato k+1… (3 niveles).
        // Orden en z: pantalla (fondo) < sección < marco del aparato.
        let M = Wm;
        for (let j = k; j < Math.min(N, k + 3); j++) {
          const P = mul(M, placement(names[j], W, H));
          const isCurrent = j === k;
          const fade = isCurrent ? String(1 - e) : "1";
          const vis = isCurrent && e >= 1 ? "hidden" : "visible";
          [screens[j], portals[j]].forEach((n, idx) => {
            n.style.visibility = vis;
            n.style.opacity = fade;
            n.style.transform = css(P);
            n.style.zIndex = String(3 * j + 1 + idx * 2);
          });
          const panel = panels[j];
          panel.style.visibility = "visible";
          panel.style.transform = css(mul(M, B(j)));
          panel.style.zIndex = String(3 * j + 2);
          M = mul(M, B(j));
        }
      };

      const st = { t: 0 };
      render(0);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${N * 130}%`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => render(st.t),
        },
      });
      tl.to(st, { t: N - 0.001, duration: N, ease: "none", onUpdate: () => render(st.t) })
        .to({}, { duration: 0.35 }); // pausa final para leer la última sección

      return () => {
        stage.classList.remove("is-pinned");
        [intro, ...panels, ...portals, ...screens].forEach((n) => {
          ["transform", "clipPath", "visibility", "opacity", "zIndex"].forEach((p) => { n.style[p] = ""; });
        });
      };
    });

    // Móvil: parallax multi-plano con recorridos grandes (estilo editorial).
    // Atrás: nombre gigante que cruza la pantalla. Medio: el aparato sube,
    // gira y crece. Adelante: objetos de redes por los bordes, cada uno a su
    // velocidad (hasta 2.4x), girando; las píldoras entran desde los costados.
    mm.add("(prefers-reduced-motion: no-preference) and (max-width: 899px)", () => {
      gsap.utils.toArray(".svc__panel", el).forEach((p, i) => {
        const dir = i % 2 ? -1 : 1;
        const full = { trigger: p, start: "top bottom", end: "bottom top", scrub: 0.5 };
        gsap.fromTo(p.querySelector(".svc__ghost"), { xPercent: 30 * dir }, { xPercent: -70 * dir, ease: "none", scrollTrigger: full });
        gsap.fromTo(p.querySelector(".svc__device"),
          { y: 50, rotation: -10 * dir, scale: 0.8 },
          { y: -40, rotation: 7 * dir, scale: 1.06, ease: "none", scrollTrigger: { ...full } });
        // Primero se ve solo el aparato; después los objetos pequeños se le unen
        // desde los costados, cada uno con su propio retraso y velocidad.
        const join = (node, i, side) => {
          const startAt = 72 - i * 9;   // empiezan más tarde que el aparato, escalonados
          const endAt = startAt - 34 + i * 4;
          gsap.fromTo(node,
            { x: () => side * window.innerWidth * 0.8, rotation: side * 30, opacity: 0 },
            { x: 0, rotation: side * -4, opacity: 1, ease: "power3.out",
              scrollTrigger: { trigger: p, start: `top ${startAt}%`, end: `top ${endAt}%`, scrub: 0.7, invalidateOnRefresh: true } });
        };
        const extras = [...p.querySelectorAll(".floater"), ...p.querySelectorAll(".svc__chip")];
        extras.forEach((node, k) => {
          const left = parseFloat(node.style.left);
          const side = Number.isNaN(left) ? (k % 2 ? 1 : -1) : left < 50 ? -1 : 1;
          join(node, k, side);
        });
        // Pausa de lectura: cuando el servicio completo está en pantalla, el scroll se detiene un momento.
        ScrollTrigger.create({ trigger: p, start: "bottom bottom", end: "+=55%", pin: true, pinSpacing: true, anticipatePin: 1 });
        gsap.fromTo(p.querySelectorAll(".svc__content > *"), { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.08,
          scrollTrigger: { trigger: p.querySelector(".svc__content"), start: "top 85%" },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} id={sv.id} className="svc" {...bgAttrs(sv)}>
      <div className="svc__stage">
        <div className="svc__world">
          <header className="section__head svc__head svc__intro">
            <h2 className="section__title display">{sv.title}</h2>
            <p className="lead">{sv.intro}</p>
          </header>

          {sv.items.map((it) => (
            <div className="svc__screen" data-device={it.device} key={`screen-${it.slug}`} aria-hidden="true">
              <Device name={it.device} mode="screen" />
            </div>
          ))}

          {sv.items.map((it) => (
            <div className="svc__portal" data-device={it.device} key={`portal-${it.slug}`} aria-hidden="true">
              <Device name={it.device} mode="portal" />
            </div>
          ))}

          {sv.items.map((it, i) => (
            <article
              className={`svc__panel svc__panel--${it.tone || "dark"} ${i === sv.items.length - 1 ? "svc__panel--last" : ""}`}
              data-device={it.device}
              key={it.slug}
              aria-labelledby={`svc-${it.slug}`}
            >
              <div className="svc__content">
                <h3 id={`svc-${it.slug}`} className="svc__name display">{it.name}</h3>
                <p className="svc__short">{it.short}</p>
                <p className="svc__desc">{it.description}</p>
                <ul className="svc__list">
                  {it.deliverables.map((d) => <li key={d}>{d}</li>)}
                </ul>
                <div className="svc__actions">
                  <a className="btn" href={waLink(it.waMessage)} target="_blank" rel="noopener">{site.ctas.talk}</a>
                  <Link className="link-line" href={`/servicios/${it.slug}/`}>
                    {site.ctas.seeService}<span className="sr-only">: {it.name}</span>
                  </Link>
                </div>
              </div>
              <div className="svc__scene">
                <Floaters seed={i} />
                {/* Plano de atrás (solo móvil): el nombre gigante */}
                <span className="svc__ghost" aria-hidden="true">{it.name}</span>
                <div className={`svc__device svc__device--${it.device}`}>
                  <Device name={it.device} mode="display" />
                </div>
                {/* Plano de adelante (solo móvil): entregables flotando */}
                {it.deliverables.slice(0, 2).map((d, k) => (
                  <span className={`svc__chip svc__chip--${k}`} data-speed={[1.4, 0.9][k]} aria-hidden="true" key={d}>{d}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
