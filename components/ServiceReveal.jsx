"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/** Entrada de página de servicio: una historia vertical se abre en la lámina de contenido. */
export default function ServiceReveal({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(el.querySelector(".spage__title"), { yPercent: 40, opacity: 0, duration: 1.1 })
        .from(el.querySelector(".spage__short"), { y: 24, opacity: 0, duration: 0.9 }, 0.15)
        .fromTo(
          el.querySelector(".spage__body"),
          { clipPath: "inset(15% 42% 15% 42% round 28px)", rotation: 8, xPercent: 30 },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", rotation: 0, xPercent: 0, duration: 1.4, ease: "expo.inOut" },
          0.25
        )
        .from(el.querySelectorAll(".spage__text > *"), { y: 30, opacity: 0, stagger: 0.07, duration: 0.8 }, 1.1);
    });
    return () => mm.revert();
  }, []);
  return <div ref={ref}>{children}</div>;
}
