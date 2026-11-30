import "./Floaters.css";

/**
 * Objetos flotantes del mundo de redes (likes, play, cursor, estrellas,
 * comentarios…) para el parallax multi-plano móvil. Cada uno lleva su
 * velocidad (data-speed), giro (data-rot) y profundidad (far/mid/near).
 */
const Heart = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3A5.6 5.6 0 0 1 12 5.9a5.6 5.6 0 0 1 9.6 5.8C19.5 16.4 12 21 12 21z" /></svg>
);

const KINDS = {
  heart: () => <span className="fl fl--heart"><Heart /></span>,
  likes: () => <span className="fl fl--pill"><Heart /> 1.248</span>,
  play: () => <span className="fl fl--play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.5v11l9-5.5z" /></svg></span>,
  cursor: () => (
    <span className="fl fl--cursor">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2l15 9.5-6.6 1.4 3.8 7.3-2.8 1.4-3.8-7.3L4 19z" /></svg>
    </span>
  ),
  stars: () => <span className="fl fl--pill fl--dark">★★★★★</span>,
  comment: () => <span className="fl fl--bubble">¡Lo quiero!</span>,
  badge: () => <span className="fl fl--badge">3</span>,
  hash: () => <span className="fl fl--hash">#</span>,
  lens: () => <span className="fl fl--lens" />,
  views: () => <span className="fl fl--pill fl--mint">▶ 24,6 k</span>,
};

// [tipo, left %, top %, velocidad, giro, profundidad]
const BASE = [
  ["heart", -5, 4, 2.2, 28, "near"],
  ["comment", 70, 8, 1.1, -14, "mid"],
  ["lens", 84, 30, 0.6, 40, "far"],
  ["cursor", 2, 34, 1.6, -22, "mid"],
  ["likes", 74, 50, 2.4, 12, "near"],
  ["hash", -4, 62, 0.7, -30, "far"],
  ["stars", 68, 74, 1.4, -8, "mid"],
  ["play", 86, 90, 2.0, 24, "near"],
  ["badge", -2, 88, 0.9, 18, "far"],
  ["views", -6, 18, 1.9, -10, "near"],
];
const ORDER = Object.keys(KINDS);

export default function Floaters({ seed = 0 }) {
  return (
    <div className="floaters" aria-hidden="true">
      {BASE.map(([kind, left, top, speed, rot, depth], i) => {
        const k = ORDER[(ORDER.indexOf(kind) + seed * 3) % ORDER.length];
        const Comp = KINDS[k];
        const flip = seed % 2 ? -1 : 1;
        return (
          <span
            key={i}
            className={`floater floater--${depth}`}
            data-speed={speed}
            data-rot={rot * flip}
            style={{ left: `${seed % 2 ? 100 - left - 10 : left}%`, top: `${top}%` }}
          >
            <Comp />
          </span>
        );
      })}
    </div>
  );
}
