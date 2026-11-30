"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // En celulares la barra del navegador cambia la altura: no recalcular por eso (evita saltos en los pins).
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };

/** Trazos dibujables de una ilustración (ver components/Illustration.jsx). */
export function strokes(scope) {
  return scope ? Array.from(scope.querySelectorAll(".ill__s, .ill__a")) : [];
}
export function fills(scope) {
  return scope ? Array.from(scope.querySelectorAll(".ill__f")) : [];
}
