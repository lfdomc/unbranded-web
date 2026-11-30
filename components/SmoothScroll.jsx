"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Scroll suave + navegación por anclas con cortina.
 * Al tocar un enlace del menú, en vez de recorrer a toda velocidad todas las
 * secciones animadas, una cortina cubre la pantalla con el nombre de la
 * sección, se salta directo al destino (las animaciones quedan en su estado
 * final) y la cortina se abre.
 */
export default function SmoothScroll({ enabled = true }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis = null;
    let tick = null;

    if (enabled && !reduce) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Cortina
    const curtain = document.createElement("div");
    curtain.className = "nav-curtain";
    curtain.setAttribute("aria-hidden", "true");
    curtain.innerHTML = '<span class="nav-curtain__label"></span><span class="nav-curtain__line"></span>';
    document.body.appendChild(curtain);
    const label = curtain.querySelector(".nav-curtain__label");
    let busy = false;

    const targetY = (target) => {
      // Si la sección está fijada (pin), su posición real es la del contenedor del pin.
      const anchor = target.closest(".pin-spacer") || target;
      return anchor.getBoundingClientRect().top + window.scrollY;
    };

    const jump = (target) => {
      // Si el menú móvil seguía abierto, liberar el scroll antes de saltar.
      document.documentElement.classList.remove("menu-open");
      if (lenis) lenis.start();
      const y = targetY(target);
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
      window.scrollTo({ top: y, behavior: "instant" });
      ScrollTrigger.update();
      // Las animaciones con scrub terminan en su estado final (sin persecución visible).
      ScrollTrigger.getAll().forEach((t) => {
        const tw = t.getTween && t.getTween();
        if (tw) tw.progress(1);
      });
    };

    const go = (target, text) => {
      if (busy) return;
      if (reduce) { jump(target); return; }
      busy = true;
      label.textContent = text || "";
      gsap.timeline({ onComplete: () => { busy = false; } })
        .set(curtain, { visibility: "visible" })
        .fromTo(curtain, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power3.inOut" })
        .fromTo(label, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.4, ease: "power3.out" }, "-=0.15")
        .fromTo(".nav-curtain__line", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out" }, "<")
        .add(() => jump(target))
        .to({}, { duration: 0.2 })
        .to(label, { yPercent: -110, opacity: 0, duration: 0.3, ease: "power2.in" })
        .to(curtain, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.55, ease: "power3.inOut" }, "-=0.1")
        .set(curtain, { visibility: "hidden" });
    };

    const onClick = (e) => {
      const a = e.target.closest("a[href*='#']");
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const target = document.querySelector(url.hash);
      if (!target) return;
      e.preventDefault();
      const text = (a.querySelector(".menu__label")?.textContent || a.textContent || "").trim();
      // Solo si el destino está a menos de media pantalla se desliza; si no, cortina
      // (en el celular las secciones animadas se recorrerían a mucha velocidad).
      const far = Math.abs(targetY(target) - window.scrollY) > window.innerHeight * 0.5;
      if (far) go(target, text);
      else if (lenis) lenis.scrollTo(targetY(target), { duration: 0.8 });
      else target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      history.pushState(null, "", url.hash);
    };
    document.addEventListener("click", onClick);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", onLoad);
      curtain.remove();
      if (tick) gsap.ticker.remove(tick);
      if (lenis) { lenis.destroy(); window.__lenis = undefined; }
    };
  }, [enabled]);

  return null;
}
