"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { site, waLink, bgAttrs } from "@/lib/site";
import "./Intelligence.css";

const it = site.intelligence;
const PATH = "M 100 100 C 160 20, 240 20, 300 100 S 440 180, 500 100 S 640 20, 700 100 S 840 180, 900 100";

/** Recorrido anuncio → venta: una línea a lo Kandinsky que se dibuja con el scroll. */
export default function Intelligence() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const mm = gsap.matchMedia();
    mm.add(
      {
        desk: "(prefers-reduced-motion: no-preference) and (min-width: 900px)",
        mob: "(prefers-reduced-motion: no-preference) and (max-width: 899px)",
      },
      (ctx) => {
        const nodes = gsap.utils.toArray(".intel__stage", el);
        if (ctx.conditions.desk) {
          const path = el.querySelector(".intel__path-draw");
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el.querySelector(".intel__pin"),
              // Centrado si cabe; si la pantalla es baja, justo debajo del menú.
              start: () => {
                const h = el.querySelector(".intel__pin").offsetHeight;
                return `top ${Math.max(80, (window.innerHeight - h) / 2)}px`;
              },
              invalidateOnRefresh: true,
              end: "+=200%",
              pin: true,
              scrub: 0.4,
              anticipatePin: 1,
            },
          });
          // La línea termina al 60 % del pin; el resto es pausa para leer antes de avanzar.
          tl.to(path, { strokeDashoffset: 0, duration: 1 }, 0).to({}, { duration: 0.65 });
          nodes.forEach((n, i) => {
            tl.fromTo(n.querySelector(".intel__label"), { opacity: 0.2, y: i % 2 ? -24 : 24 }, { opacity: 1, y: 0, duration: 0.15 }, i * 0.2);
            tl.fromTo(n.querySelector(".intel__dot"), { scale: 0.3 }, { scale: 1, duration: 0.15 }, i * 0.2);
          });
        } else {
          nodes.forEach((n) =>
            gsap.fromTo(n, { opacity: 0.2, x: -24 }, {
              opacity: 1, x: 0, ease: "none",
              scrollTrigger: { trigger: n, start: "top 85%", end: "top 60%", scrub: 0.5 },
            })
          );
        }
        gsap.fromTo(".intel__step", { opacity: 0, y: 50 }, {
          opacity: 1, y: 0, stagger: 0.12, duration: 0.9, ease: "expo.out",
          scrollTrigger: { trigger: el.querySelector(".intel__steps"), start: "top 80%" },
        });
      }
    );
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} id={it.id} className="intel section" {...bgAttrs(it)}>
      <div className="intel__pin">
      <header className="section__head">
        <h2 className="section__title display">{it.title}</h2>
        <p className="lead">{it.intro}</p>
      </header>

      <div className="intel__journey">
        <svg className="intel__svg" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
          <path d={PATH} className="intel__path-base" />
          <path d={PATH} className="intel__path-draw" />
        </svg>
        <ol className="intel__stages">
          {it.stages.map((s, i) => (
            <li className={`intel__stage ${i % 2 ? "is-low" : "is-high"}`} key={s.name}>
              <span className="intel__dot" aria-hidden />
              <span className="intel__label">
                <span className="intel__name display">{s.name}</span>
                <span className="intel__detail">{s.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      </div>

      <div className="intel__steps">
        {it.steps.map((s) => (
          <div className="intel__step" key={s.title}>
            <h3 className="display">{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>

      <div className="intel__foot">
        <p className="intel__disclaimer">{it.disclaimer}</p>
        <a className="btn" href={waLink("Hola Unbranded, quiero saber más de Unbranded Intelligence.")} target="_blank" rel="noopener">
          {site.ctas.talk}
        </a>
      </div>
    </section>
  );
}
