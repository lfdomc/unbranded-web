"use client";
import { useEffect, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import "./SideIndex.css";

/** Índice lateral (como la columna de puntos de un catálogo de museo). */
export default function SideIndex() {
  const [items, setItems] = useState([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let triggers = [];
    const raf = requestAnimationFrame(() => {
      const secs = Array.from(document.querySelectorAll("[data-index-label]"));
      setItems(secs.map((s) => ({ id: s.id, label: s.dataset.indexLabel })));
      triggers = secs.map((s, i) =>
        ScrollTrigger.create({
          trigger: s,
          start: "top 50%",
          end: "bottom 50%",
          refreshPriority: -1,
          onToggle: (self) => self.isActive && setActive(i),
        })
      );
    });
    return () => { cancelAnimationFrame(raf); triggers.forEach((t) => t.kill()); };
  }, []);

  if (items.length < 2) return null;

  return (
    <nav className="sideindex" aria-label="Secciones de la página">
      <ol>
        {items.map((it, i) => (
          <li key={it.id} className={i === active ? "is-active" : ""}>
            <a href={`#${it.id}`} aria-current={i === active ? "true" : undefined}>
              <span className="sideindex__tick" aria-hidden />
              <span className="sideindex__label">{it.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
