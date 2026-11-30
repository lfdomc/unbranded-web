/**
 * Objetos con volumen (luz, sombra y material) para el parallax móvil.
 * Tres por servicio, relacionados con lo que hace cada uno.
 * viewBox 0 0 120 120. Los ids de degradados llevan el nombre del objeto
 * (cada objeto aparece una sola vez por página).
 */

const Shadow = ({ cx = 60, cy = 110, rx = 40, ry = 7 }) => (
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#000" opacity="0.35" filter="url(#o3-blur)" />
);

export function Objects3DDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <filter id="o3-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
        <linearGradient id="o3-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef1f2" /><stop offset="0.45" stopColor="#9aa3a8" /><stop offset="0.7" stopColor="#d9dee0" /><stop offset="1" stopColor="#5d666b" />
        </linearGradient>
        <linearGradient id="o3-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a9781f" /><stop offset="0.35" stopColor="#ffe08a" /><stop offset="0.6" stopColor="#e2a93b" /><stop offset="1" stopColor="#8a5f16" />
        </linearGradient>
        <linearGradient id="o3-dark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a5257" /><stop offset="0.5" stopColor="#1d2225" /><stop offset="1" stopColor="#0b0d0e" />
        </linearGradient>
        <linearGradient id="o3-mint" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c9f7ef" /><stop offset="0.5" stopColor="#7de2d2" /><stop offset="1" stopColor="#2a8f82" />
        </linearGradient>
        <linearGradient id="o3-ivory" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#e9e4da" /><stop offset="1" stopColor="#b9b2a5" />
        </linearGradient>
        <linearGradient id="o3-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e2b27a" /><stop offset="0.6" stopColor="#b97d44" /><stop offset="1" stopColor="#7a4a22" />
        </linearGradient>
        <linearGradient id="o3-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff8a7a" /><stop offset="0.5" stopColor="#e2453a" /><stop offset="1" stopColor="#9a1f18" />
        </linearGradient>
        <radialGradient id="o3-glass" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="rgba(255,255,255,0.85)" /><stop offset="0.25" stopColor="rgba(220,245,255,0.35)" /><stop offset="1" stopColor="rgba(120,180,200,0.15)" />
        </radialGradient>
        <radialGradient id="o3-sphere" cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="rgba(255,255,255,0.7)" /><stop offset="0.35" stopColor="rgba(255,255,255,0)" /><stop offset="1" stopColor="rgba(0,0,0,0.35)" />
        </radialGradient>
      </defs>
    </svg>
  );
}

const OBJECTS = {
  /* ------------------------------------------------ Estrategia */
  knight: (
    <>
      <Shadow rx={34} />
      <ellipse cx="60" cy="102" rx="34" ry="9" fill="url(#o3-dark)" />
      <rect x="26" y="92" width="68" height="10" fill="url(#o3-dark)" />
      <ellipse cx="60" cy="92" rx="34" ry="9" fill="#3a4246" />
      <ellipse cx="60" cy="86" rx="26" ry="7" fill="url(#o3-dark)" />
      <path d="M38 86 C38 70 46 62 44 52 C38 50 32 46 34 40 C36 32 46 22 58 18 L62 10 L66 18 C80 22 88 38 86 58 C85 70 82 78 82 86 Z" fill="url(#o3-dark)" />
      <path d="M58 18 C70 20 80 32 80 50" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="34" r="2.6" fill="#7de2d2" />
      <path d="M66 26 C72 30 78 40 78 52 M70 30 C74 36 76 44 76 52" stroke="#2a3134" strokeWidth="2" fill="none" />
    </>
  ),
  compass: (
    <>
      <Shadow rx={38} />
      <circle cx="60" cy="58" r="44" fill="url(#o3-metal)" />
      <rect x="54" y="6" width="12" height="10" rx="3" fill="url(#o3-metal)" />
      <circle cx="60" cy="58" r="36" fill="url(#o3-ivory)" />
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const r1 = i % 4 === 0 ? 26 : 30;
        return <line key={i} x1={(60 + Math.sin(a) * r1).toFixed(2)} y1={(58 - Math.cos(a) * r1).toFixed(2)} x2={(60 + Math.sin(a) * 34).toFixed(2)} y2={(58 - Math.cos(a) * 34).toFixed(2)} stroke="#3a3f42" strokeWidth={i % 4 === 0 ? 2 : 1} />;
      })}
      <path d="M60 30 L67 58 L60 58 Z" fill="#e2453a" /><path d="M60 30 L53 58 L60 58 Z" fill="#b8322a" />
      <path d="M60 86 L53 58 L60 58 Z" fill="#f5f5f5" /><path d="M60 86 L67 58 L60 58 Z" fill="#cfcac0" />
      <circle cx="60" cy="58" r="4" fill="url(#o3-gold)" />
      <circle cx="60" cy="58" r="36" fill="url(#o3-sphere)" />
      <path d="M34 40 A34 34 0 0 1 58 24" stroke="rgba(255,255,255,0.8)" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  ),
  notebook: (
    <>
      <Shadow rx={40} cy={108} />
      <path d="M22 26 L92 16 L100 92 L30 104 Z" fill="#1a3d3a" />
      <path d="M20 22 L90 12 L98 88 L28 100 Z" fill="url(#o3-ivory)" />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M34 ${42 + i * 10} L88 ${34 + i * 10}`} stroke="#9fb3b1" strokeWidth="1.2" />)}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={`r${i}`} d={`M${30 + i * 9} ${19 - i * 1.3} c-4 -8 4 -10 6 -2`} fill="none" stroke="url(#o3-metal)" strokeWidth="2.4" />
      ))}
      <g transform="rotate(-35 70 70)">
        <rect x="40" y="66" width="64" height="9" rx="2" fill="#f2c94c" />
        <rect x="40" y="66" width="64" height="3" fill="#ffe08a" />
        <path d="M104 66 L116 70.5 L104 75 Z" fill="#e9c9a0" />
        <path d="M112 69 L116 70.5 L112 72 Z" fill="#2b2520" />
        <rect x="34" y="66" width="7" height="9" fill="url(#o3-metal)" />
        <rect x="28" y="66" width="7" height="9" rx="2" fill="#ff8a8a" />
      </g>
    </>
  ),

  /* ------------------------------------------------ Producción */
  clapper: (
    <>
      <Shadow rx={42} />
      <rect x="16" y="48" width="88" height="56" rx="4" fill="url(#o3-dark)" />
      <path d="M26 62 H94 M26 76 H70 M26 90 H60" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
      <text x="76" y="94" fill="#7de2d2" fontFamily="Archivo Variable, Arial, sans-serif" fontSize="9" fontWeight="700">TOMA 3</text>
      <rect x="16" y="38" width="88" height="12" fill="#f5f5f5" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${18 + i * 18} 50 L${28 + i * 18} 38 H${36 + i * 18} L${26 + i * 18} 50 Z`} fill="#1d2225" />)}
      <g transform="rotate(-18 16 34)">
        <rect x="16" y="22" width="88" height="12" fill="#f5f5f5" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${18 + i * 18} 34 L${28 + i * 18} 22 H${36 + i * 18} L${26 + i * 18} 34 Z`} fill="#1d2225" />)}
      </g>
      <circle cx="18" cy="36" r="4" fill="url(#o3-metal)" />
      <path d="M18 52 V100" stroke="rgba(255,255,255,0.15)" strokeWidth="3" />
    </>
  ),
  reel: (
    <>
      <Shadow rx={36} />
      <path d="M96 70 C106 80 110 96 116 112 L104 116 C98 100 94 86 86 78 Z" fill="#1d2225" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={96 + i * 3} y={82 + i * 7} width="4" height="3" fill="#7d8589" transform={`rotate(-25 ${98 + i * 3} ${84 + i * 7})`} />)}
      <circle cx="56" cy="56" r="46" fill="url(#o3-metal)" />
      <circle cx="56" cy="56" r="40" fill="#5d666b" />
      <circle cx="56" cy="56" r="34" fill="#2a2f33" />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        return <circle key={i} cx={(56 + Math.cos(a) * 20).toFixed(2)} cy={(56 + Math.sin(a) * 20).toFixed(2)} r="9" fill="url(#o3-metal)" />;
      })}
      <circle cx="56" cy="56" r="7" fill="url(#o3-dark)" />
      <circle cx="56" cy="56" r="46" fill="url(#o3-sphere)" />
    </>
  ),
  mic: (
    <>
      <Shadow rx={30} />
      <rect x="54" y="74" width="12" height="30" fill="url(#o3-metal)" />
      <ellipse cx="60" cy="106" rx="28" ry="6" fill="url(#o3-dark)" />
      <path d="M36 60 A24 24 0 0 0 84 60" fill="none" stroke="url(#o3-metal)" strokeWidth="5" />
      <rect x="44" y="12" width="32" height="56" rx="16" fill="url(#o3-dark)" />
      <rect x="46" y="14" width="28" height="30" rx="14" fill="url(#o3-metal)" />
      {[0, 1, 2, 3, 4].map((r) => <path key={r} d={`M48 ${20 + r * 5} H72`} stroke="rgba(0,0,0,0.35)" strokeWidth="1.4" />)}
      <rect x="44" y="44" width="32" height="5" fill="#7de2d2" />
      <path d="M52 18 C50 24 50 32 52 38" stroke="rgba(255,255,255,0.8)" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  ),

  /* ------------------------------------------------ Redes y diseño */
  palette: (
    <>
      <Shadow rx={44} />
      <path d="M60 14 C96 14 114 38 110 62 C106 84 86 82 80 90 C74 100 80 108 64 108 C32 108 10 88 10 60 C10 32 30 14 60 14 Z" fill="url(#o3-wood)" />
      <ellipse cx="34" cy="76" rx="9" ry="7" fill="#5a3a1c" />
      {[["#e2453a", 36, 40], ["#f2c94c", 58, 30], ["#2f5bd3", 82, 38], ["#7de2d2", 92, 60], ["#f5f5f5", 58, 60]].map(([c, x, y]) => (
        <g key={x}><circle cx={x} cy={y} r="9" fill={c} /><circle cx={x} cy={y} r="9" fill="url(#o3-sphere)" /></g>
      ))}
      <g transform="rotate(32 86 92)">
        <rect x="40" y="88" width="62" height="6" rx="3" fill="#2a2f33" />
        <rect x="100" y="87" width="8" height="8" fill="url(#o3-metal)" />
        <path d="M108 87 C116 88 120 91 120 91 C120 91 116 94 108 95 Z" fill="#e2453a" />
      </g>
    </>
  ),
  polaroid: (
    <>
      <Shadow rx={38} />
      <g transform="rotate(-10 60 60)">
        <rect x="20" y="14" width="80" height="94" rx="2" fill="url(#o3-ivory)" />
        <rect x="27" y="21" width="66" height="62" fill="#ffb36b" />
        <rect x="27" y="21" width="66" height="34" fill="#7aa8d6" />
        <circle cx="72" cy="52" r="11" fill="#ffe08a" />
        <path d="M27 66 Q50 56 66 66 T93 62 V83 H27 Z" fill="#1a3d3a" />
        <rect x="27" y="21" width="66" height="62" fill="url(#o3-sphere)" opacity="0.5" />
        <path d="M34 96 C44 92 54 98 64 94" stroke="#6b6259" strokeWidth="1.6" fill="none" />
      </g>
    </>
  ),
  swatches: (
    <>
      <Shadow rx={40} />
      {["#e2453a", "#f2c94c", "#7de2d2", "#2f5bd3", "#1a3d3a"].map((c, i) => (
        <g key={c} transform={`rotate(${-40 + i * 18} 30 98)`}>
          <rect x="22" y="18" width="20" height="86" rx="4" fill="#fbf8f2" />
          <rect x="24" y="20" width="16" height="56" rx="2" fill={c} />
          <rect x="24" y="20" width="16" height="56" rx="2" fill="url(#o3-sphere)" opacity="0.4" />
        </g>
      ))}
      <circle cx="30" cy="96" r="5" fill="url(#o3-metal)" />
    </>
  ),

  /* ------------------------------------------------ Publicidad */
  megaphone: (
    <>
      <Shadow rx={42} />
      <path d="M20 46 L84 18 L84 96 L20 70 Z" fill="url(#o3-ivory)" />
      <ellipse cx="84" cy="57" rx="12" ry="39" fill="url(#o3-red)" />
      <ellipse cx="84" cy="57" rx="7" ry="30" fill="#2a2f33" />
      <rect x="10" y="44" width="14" height="28" rx="4" fill="url(#o3-dark)" />
      <path d="M40 66 L36 96 H48 L52 70" fill="url(#o3-dark)" />
      <path d="M26 48 L80 24" stroke="rgba(255,255,255,0.9)" strokeWidth="3" strokeLinecap="round" />
      <path d="M100 38 C108 48 108 66 100 76" stroke="#7de2d2" strokeWidth="4" fill="none" strokeLinecap="round" />
    </>
  ),
  target: (
    <>
      <Shadow rx={40} />
      {[46, 38, 30, 22, 14, 7].map((r, i) => <circle key={r} cx="56" cy="58" r={r} fill={i % 2 ? "#f5f5f5" : "#e2453a"} />)}
      <circle cx="56" cy="58" r="46" fill="url(#o3-sphere)" />
      <g transform="rotate(-38 58 56)">
        <path d="M58 56 L66 55 L66 57 Z" fill="url(#o3-metal)" />
        <rect x="66" y="53.5" width="26" height="5" rx="2" fill="url(#o3-metal)" />
        <rect x="92" y="55" width="12" height="2" fill="#1d2225" />
        <path d="M102 56 L120 44 L114 56 L120 68 Z" fill="#7de2d2" />
      </g>
    </>
  ),
  coins: (
    <>
      <Shadow rx={40} cy={112} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="22" y={88 - i * 11} width="56" height="11" fill="url(#o3-gold)" />
          <ellipse cx="50" cy={99 - i * 11} rx="28" ry="8" fill="url(#o3-gold)" />
          <ellipse cx="50" cy={88 - i * 11} rx="28" ry="8" fill="#ffd36a" />
        </g>
      ))}
      <ellipse cx="50" cy="44" rx="20" ry="5" fill="none" stroke="#c48a22" strokeWidth="1.5" />
      <g transform="rotate(14 92 62)">
        <ellipse cx="92" cy="62" rx="20" ry="20" fill="url(#o3-gold)" />
        <ellipse cx="92" cy="62" rx="15" ry="15" fill="#ffd36a" />
        <text x="92" y="69" textAnchor="middle" fill="#a9781f" fontFamily="Bodoni Moda Variable, Didot, serif" fontSize="20">$</text>
      </g>
    </>
  ),

  /* ------------------------------------------------ Intelligence */
  magnifier: (
    <>
      <Shadow rx={40} />
      <g transform="rotate(-35 60 60)">
        <rect x="54" y="74" width="12" height="40" rx="5" fill="url(#o3-dark)" />
        <rect x="52" y="70" width="16" height="10" rx="2" fill="url(#o3-metal)" />
      </g>
      <circle cx="50" cy="48" r="38" fill="url(#o3-metal)" />
      <circle cx="50" cy="48" r="31" fill="#cfe9f2" />
      <path d="M30 58 L42 50 L52 54 L68 36" stroke="#127a6e" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="50" cy="48" r="31" fill="url(#o3-glass)" />
      <path d="M28 36 A26 26 0 0 1 46 22" stroke="rgba(255,255,255,0.9)" strokeWidth="4" fill="none" strokeLinecap="round" />
    </>
  ),
  bars: (
    <>
      <Shadow rx={46} cy={108} />
      {[[16, 40, "#2a8f82"], [44, 60, "#7de2d2"], [72, 82, "#c9f7ef"]].map(([x, h, c], i) => (
        <g key={i}>
          <path d={`M${x} ${104 - h} L${x + 18} ${96 - h} L${x + 30} ${102 - h} L${x + 12} ${110 - h} Z`} fill={c} />
          <path d={`M${x} ${104 - h} L${x + 12} ${110 - h} L${x + 12} 110 L${x} 104 Z`} fill={c} opacity="0.75" />
          <path d={`M${x} ${104 - h} L${x + 12} ${110 - h} L${x + 12} 110 L${x} 104 Z`} fill="#000" opacity="0.25" />
          <path d={`M${x + 12} ${110 - h} L${x + 30} ${102 - h} L${x + 30} 102 L${x + 12} 110 Z`} fill={c} />
          <path d={`M${x + 12} ${110 - h} L${x + 30} ${102 - h} L${x + 30} 102 L${x + 12} 110 Z`} fill="#000" opacity="0.45" />
        </g>
      ))}
      <path d="M20 54 L56 34 L90 18" stroke="#e2453a" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M84 16 L92 17 L89 25" stroke="#e2453a" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  pie: (
    <>
      <Shadow rx={44} />
      <path d="M14 60 V70 A46 22 0 0 0 106 70 V60 Z" fill="#1a3d3a" />
      <ellipse cx="60" cy="60" rx="46" ry="22" fill="url(#o3-mint)" />
      <path d="M60 60 L60 38 A46 22 0 0 1 104 54 Z" fill="#1a3d3a" />
      <path d="M60 60 L14 60 A46 22 0 0 1 36 41 Z" fill="#f2c94c" />
      <g transform="translate(8 -10)">
        <path d="M60 60 V70 L104 64 V54 Z" fill="#7a2a20" />
        <path d="M60 60 L104 54 A46 22 0 0 1 84 79 Z" fill="url(#o3-red)" />
        <path d="M60 60 V70 L84 89 V79 Z" fill="#9a1f18" />
      </g>
      <ellipse cx="60" cy="60" rx="46" ry="22" fill="url(#o3-sphere)" opacity="0.6" />
    </>
  ),
};

/** Objetos por aparato/servicio. */
export const SERVICE_OBJECTS = {
  monitor: ["knight", "compass", "notebook"],
  cinema: ["clapper", "reel", "mic"],
  phone: ["palette", "polaroid", "swatches"],
  tv: ["megaphone", "target", "coins"],
  laptop: ["magnifier", "bars", "pie"],
};

export default function Object3D({ name }) {
  return (
    <svg className="o3" viewBox="0 0 120 120" aria-hidden="true" overflow="visible">
      {OBJECTS[name] || null}
    </svg>
  );
}
