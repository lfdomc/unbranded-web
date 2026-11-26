"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

/** Trazos dibujables de una ilustración (ver components/Illustration.jsx). */
export function strokes(scope) {
  return scope ? Array.from(scope.querySelectorAll(".ill__s, .ill__a")) : [];
}
export function fills(scope) {
  return scope ? Array.from(scope.querySelectorAll(".ill__f")) : [];
}
