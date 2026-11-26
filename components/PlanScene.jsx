import "./PlanScene.css";

/**
 * Escenas realistas y de color para cada plan (objetos propios, sin reciclar
 * los aparatos de Servicios y fuera de la paleta verde):
 *  - moodboard: corcho con polaroids, muestras de color y chinches (presencia constante)
 *  - billboard: valla publicitaria en una azotea al atardecer (pautar y crecer)
 *  - dartboard: diana con dardos en el centro (performance: dar en el blanco)
 */

/* ------------------------------------------------------------ Moodboard */
function Moodboard() {
  const speck = [];
  for (let i = 0; i < 160; i++) {
    const x = (i * 97) % 800;
    const y = (i * 53 + (i % 7) * 31) % 700;
    speck.push(<circle key={i} cx={x} cy={y} r={1 + (i % 3)} fill={i % 2 ? "#8a5a32" : "#e2b98a"} opacity="0.5" />);
  }
  const polaroid = (x, y, rot, photo, caption, key) => (
    <g key={key} transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x="-4" y="6" width="188" height="218" fill="#000" opacity="0.28" filter="url(#mb-soft)" />
      <rect width="180" height="212" fill="#fbf8f2" />
      <rect x="12" y="12" width="156" height="150" fill={`url(#${photo})`} />
      {photo === "mb-sunset" ? (
        <>
          <circle cx="90" cy="110" r="26" fill="#ffe08a" />
          <path d="M12 125 Q60 112 90 126 T168 120 V162 H12 Z" fill="#3b2a6b" opacity="0.85" />
        </>
      ) : null}
      {photo === "mb-sea" ? (
        <>
          <path d="M12 110 Q50 100 90 112 T168 106 V162 H12 Z" fill="#1d4fa3" />
          <path d="M12 128 Q50 120 90 130 T168 124" stroke="#ffffff" strokeWidth="3" fill="none" opacity="0.6" />
          <circle cx="130" cy="50" r="14" fill="#fff4c2" />
        </>
      ) : null}
      {photo === "mb-food" ? (
        <>
          <circle cx="90" cy="88" r="52" fill="#fff4ea" />
          <circle cx="90" cy="88" r="40" fill="#e8553f" />
          <circle cx="76" cy="78" r="7" fill="#ffd35c" /><circle cx="104" cy="96" r="7" fill="#ffd35c" /><circle cx="98" cy="72" r="5" fill="#fff" />
        </>
      ) : null}
      <text x="90" y="192" textAnchor="middle" fill="#3a2d24" fontFamily="Bodoni Moda Variable, Didot, serif" fontStyle="italic" fontSize="17">{caption}</text>
    </g>
  );
  const swatch = (x, y, rot, color, name, code, key) => (
    <g key={key} transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x="-3" y="5" width="112" height="160" fill="#000" opacity="0.25" filter="url(#mb-soft)" />
      <rect width="108" height="156" fill="#ffffff" />
      <rect width="108" height="104" fill={color} />
      <text x="10" y="126" fill="#1d1a17" fontFamily="Archivo Variable, Arial, sans-serif" fontSize="11" fontWeight="800">{name}</text>
      <text x="10" y="143" fill="#6b6259" fontFamily="Archivo Variable, Arial, sans-serif" fontSize="9">{code}</text>
    </g>
  );
  const pin = (x, y, c, key) => (
    <g key={key}>
      <ellipse cx={x + 6} cy={y + 8} rx="9" ry="5" fill="#000" opacity="0.3" filter="url(#mb-soft)" />
      <circle cx={x} cy={y} r="10" fill={c} />
      <circle cx={x - 3} cy={y - 3} r="3.5" fill="#fff" opacity="0.6" />
    </g>
  );
  return (
    <svg viewBox="0 0 800 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <filter id="mb-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
        <radialGradient id="mb-cork" cx="0.45" cy="0.35" r="0.85">
          <stop offset="0" stopColor="#d9a873" />
          <stop offset="0.7" stopColor="#b47c4b" />
          <stop offset="1" stopColor="#6e4527" />
        </radialGradient>
        <linearGradient id="mb-sunset" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff7a59" />
          <stop offset="0.6" stopColor="#ffb36b" />
          <stop offset="1" stopColor="#ffd38a" />
        </linearGradient>
        <linearGradient id="mb-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8ecbff" />
          <stop offset="1" stopColor="#3f7fd6" />
        </linearGradient>
        <linearGradient id="mb-food" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2c14e" />
          <stop offset="1" stopColor="#e07b39" />
        </linearGradient>
      </defs>
      <rect width="800" height="700" fill="url(#mb-cork)" />
      {speck}
      {polaroid(70, 70, -8, "mb-sunset", "lanzamiento", "p1")}
      {polaroid(300, 40, 5, "mb-food", "menú nuevo", "p2")}
      {polaroid(520, 110, -4, "mb-sea", "verano", "p3")}
      {swatch(120, 380, 6, "#ff6b57", "CORAL", "Campaña · 01", "s1")}
      {swatch(260, 360, -5, "#f4b740", "MOSTAZA", "Campaña · 02", "s2")}
      {swatch(400, 390, 3, "#2f5bd3", "COBALTO", "Campaña · 03", "s3")}
      {/* Cintas washi */}
      <rect x="350" y="28" width="90" height="24" fill="#ff9fb1" opacity="0.85" transform="rotate(8 395 40)" />
      <rect x="570" y="95" width="80" height="22" fill="#ffd35c" opacity="0.85" transform="rotate(-12 610 106)" />
      {/* Nota adhesiva */}
      <g transform="translate(560 400) rotate(7)">
        <rect x="-3" y="6" width="170" height="160" fill="#000" opacity="0.25" filter="url(#mb-soft)" />
        <rect width="166" height="156" fill="#ffe27a" />
        <text x="16" y="44" fill="#2b2520" fontFamily="Bodoni Moda Variable, Didot, serif" fontStyle="italic" fontSize="22">8 posts</text>
        <text x="16" y="76" fill="#2b2520" fontFamily="Bodoni Moda Variable, Didot, serif" fontStyle="italic" fontSize="22">4 historias</text>
        <path d="M16 96 H140 M16 120 H110" stroke="#c9a640" strokeWidth="2" />
      </g>
      {pin(160, 82, "#e8553f", "a")}
      {pin(390, 52, "#2f5bd3", "b")}
      {pin(610, 122, "#f4b740", "c")}
      {pin(175, 392, "#7a3fb5", "d")}
      {pin(640, 412, "#e8553f", "e")}
      {/* Lápiz */}
      <g transform="translate(110 600) rotate(-14)">
        <rect width="300" height="22" rx="4" fill="#f4b740" />
        <rect x="300" width="26" height="22" fill="#e9c9a0" />
        <path d="M326 0 L352 11 L326 22 Z" fill="#e9c9a0" />
        <path d="M344 7 L352 11 L344 15 Z" fill="#2b2520" />
        <rect x="-22" width="22" height="22" rx="4" fill="#ff8a8a" />
        <rect x="-4" width="8" height="22" fill="#c0c4c8" />
      </g>
      <rect width="800" height="700" fill="url(#mb-vig)" />
      <defs>
        <radialGradient id="mb-vig" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.6" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(40,20,5,0.55)" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/* ------------------------------------------------------------ Billboard */
function Billboard() {
  const windows = [];
  const buildings = [
    [0, 470, 120], [110, 420, 90], [190, 500, 110], [560, 440, 100], [650, 390, 80], [720, 460, 90],
  ];
  buildings.forEach(([x, top, w], b) => {
    for (let yy = top + 20; yy < 690; yy += 26) {
      for (let xx = x + 12; xx < x + w - 14; xx += 20) {
        const lit = ((xx * 7 + yy * 3 + b) % 5) < 2;
        windows.push(<rect key={`${b}-${xx}-${yy}`} x={xx} y={yy} width="10" height="14" fill={lit ? "#ffd27a" : "#2a2350"} opacity={lit ? 0.9 : 1} />);
      }
    }
  });
  return (
    <svg viewBox="0 0 800 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="bb-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b2a6b" />
          <stop offset="0.35" stopColor="#7a3fb5" />
          <stop offset="0.6" stopColor="#ff5e7e" />
          <stop offset="0.85" stopColor="#ff9a5a" />
          <stop offset="1" stopColor="#ffc46b" />
        </linearGradient>
        <radialGradient id="bb-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff2c2" />
          <stop offset="0.4" stopColor="#ffd27a" />
          <stop offset="1" stopColor="rgba(255,154,90,0)" />
        </radialGradient>
        <linearGradient id="bb-ad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f5bd3" />
          <stop offset="1" stopColor="#1a2f7a" />
        </linearGradient>
        <linearGradient id="bb-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1c1a2e" />
          <stop offset="0.5" stopColor="#4a4466" />
          <stop offset="1" stopColor="#1c1a2e" />
        </linearGradient>
        <filter id="bb-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" /></filter>
      </defs>
      <rect width="800" height="700" fill="url(#bb-sky)" />
      <circle cx="400" cy="560" r="170" fill="url(#bb-sun)" />
      {/* Nubes */}
      <path d="M60 160 q30 -26 70 -10 q20 -24 56 -6 q40 -4 40 22 z" fill="#ff9fb1" opacity="0.55" />
      <path d="M560 120 q30 -22 64 -8 q24 -20 54 -2 q34 0 34 20 z" fill="#ffb3a0" opacity="0.5" />
      {/* Aves */}
      <path d="M640 220 q8 -8 16 0 q8 -8 16 0 M600 250 q6 -6 12 0 q6 -6 12 0" stroke="#2b2a6b" strokeWidth="2.5" fill="none" />
      {/* Ciudad */}
      {buildings.map(([x, top, w], i) => (
        <rect key={i} x={x} y={top} width={w} height={700 - top} fill={i % 2 ? "#1c1840" : "#241e52"} />
      ))}
      {windows}
      {/* Azotea */}
      <rect x="270" y="560" width="290" height="140" fill="#18153a" />
      {/* Estructura de la valla */}
      <rect x="320" y="440" width="14" height="130" fill="url(#bb-steel)" />
      <rect x="500" y="440" width="14" height="130" fill="url(#bb-steel)" />
      <path d="M327 470 L507 540 M507 470 L327 540" stroke="#2c2850" strokeWidth="6" />
      <rect x="250" y="430" width="330" height="10" fill="#2c2850" />
      <path d="M250 440 V452 H580 V440" fill="none" stroke="#3a3466" strokeWidth="3" />
      {/* Panel publicitario */}
      <rect x="236" y="250" width="360" height="184" fill="#121028" />
      <rect x="246" y="260" width="340" height="164" fill="url(#bb-ad)" />
      <circle cx="530" cy="340" r="60" fill="#f4b740" />
      <circle cx="530" cy="340" r="42" fill="#ff6b57" />
      <text x="266" y="316" fill="#ffffff" fontFamily="Bodoni Moda Variable, Didot, serif" fontSize="34">Llegá a</text>
      <text x="266" y="356" fill="#ffd35c" fontFamily="Bodoni Moda Variable, Didot, serif" fontStyle="italic" fontSize="34">más gente.</text>
      <rect x="266" y="378" width="120" height="26" fill="#ffffff" />
      <text x="326" y="396" textAnchor="middle" fill="#1a2f7a" fontFamily="Archivo Variable, Arial, sans-serif" fontSize="12" fontWeight="800">ESCRIBINOS</text>
      {/* Reflectores */}
      {[290, 410, 530].map((x) => (
        <g key={x}>
          <path d={`M${x} 240 L${x - 20} 200`} stroke="#2c2850" strokeWidth="5" />
          <rect x={x - 34} y="190" width="28" height="14" rx="3" fill="#2c2850" transform={`rotate(25 ${x - 20} 197)`} />
          <ellipse cx={x} cy="280" rx="70" ry="40" fill="#fff6cf" opacity="0.18" filter="url(#bb-glow)" />
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------ Dartboard */
function Dartboard() {
  const cx = 400;
  const cy = 330;
  const seg = (r1, r2, a1, a2) => {
    const p = (r, a) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
    return `M${p(r1, a1)} L${p(r2, a1)} A${r2} ${r2} 0 0 1 ${p(r2, a2)} L${p(r1, a2)} A${r1} ${r1} 0 0 0 ${p(r1, a1)} Z`;
  };
  const N = 20;
  const nums = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
  const parts = [];
  for (let i = 0; i < N; i++) {
    const a1 = ((i - 0.5) / N) * Math.PI * 2 - Math.PI / 2;
    const a2 = ((i + 0.5) / N) * Math.PI * 2 - Math.PI / 2;
    const dark = i % 2 === 0;
    parts.push(<path key={`s${i}`} d={seg(20, 120, a1, a2)} fill={dark ? "#141414" : "#f1e6cf"} />);
    parts.push(<path key={`t${i}`} d={seg(120, 132, a1, a2)} fill={dark ? "#d93a2f" : "#2f5bd3"} />);
    parts.push(<path key={`o${i}`} d={seg(132, 195, a1, a2)} fill={dark ? "#141414" : "#f1e6cf"} />);
    parts.push(<path key={`d${i}`} d={seg(195, 207, a1, a2)} fill={dark ? "#d93a2f" : "#2f5bd3"} />);
    const am = (i / N) * Math.PI * 2 - Math.PI / 2;
    parts.push(
      <text key={`n${i}`} x={(cx + 228 * Math.cos(am)).toFixed(1)} y={(cy + 228 * Math.sin(am) + 6).toFixed(1)} textAnchor="middle"
        fill="#f5f0e6" fontFamily="Archivo Variable, Arial, sans-serif" fontSize="16" fontWeight="700">{nums[i]}</text>
    );
  }
  const dart = (tx, ty, ang, flight, key) => (
    <g key={key} transform={`translate(${tx} ${ty}) rotate(${ang})`}>
      <ellipse cx="60" cy="18" rx="70" ry="8" fill="#000" opacity="0.25" filter="url(#db-soft)" />
      <path d="M0 0 L22 -2 L22 2 Z" fill="#c0c4c8" />
      <rect x="22" y="-4" width="56" height="8" rx="3" fill="url(#db-barrel)" />
      <rect x="78" y="-2" width="40" height="4" fill="#2b2b2b" />
      <path d={`M112 0 L160 -26 L168 -24 L132 0 L168 24 L160 26 Z`} fill={flight} />
      <path d={`M112 0 L160 -26 L168 -24 L132 0`} fill="#ffffff" opacity="0.25" />
    </g>
  );
  return (
    <svg viewBox="0 0 800 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <filter id="db-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8" /></filter>
        <linearGradient id="db-wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a2f5c" />
          <stop offset="1" stopColor="#15122a" />
        </linearGradient>
        <radialGradient id="db-spot" cx="0.5" cy="0.45" r="0.55">
          <stop offset="0" stopColor="rgba(255,230,180,0.35)" />
          <stop offset="1" stopColor="rgba(255,230,180,0)" />
        </radialGradient>
        <linearGradient id="db-barrel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8e8e8" />
          <stop offset="0.5" stopColor="#8a8f94" />
          <stop offset="1" stopColor="#3b3f43" />
        </linearGradient>
      </defs>
      <rect width="800" height="700" fill="url(#db-wall)" />
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={i} x={i * 90} y="0" width="2" height="700" fill="rgba(255,255,255,0.05)" />
      ))}
      <rect width="800" height="700" fill="url(#db-spot)" />
      <circle cx={cx + 14} cy={cy + 20} r="262" fill="#000" opacity="0.45" filter="url(#db-soft)" />
      <circle cx={cx} cy={cy} r="258" fill="#1d1a17" />
      <circle cx={cx} cy={cy} r="250" fill="#2a2520" />
      {parts}
      <circle cx={cx} cy={cy} r="20" fill="#2f5bd3" />
      <circle cx={cx} cy={cy} r="9" fill="#d93a2f" />
      <circle cx={cx} cy={cy} r="207" fill="none" stroke="#c9c2b0" strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r="132" fill="none" stroke="#c9c2b0" strokeWidth="1" />
      {dart(cx + 2, cy - 1, -28, "#f4b740", "d1")}
      {dart(cx + 10, cy + 6, -8, "#ff6b57", "d2")}
      {dart(cx - 4, cy + 4, -46, "#7a3fb5", "d3")}
    </svg>
  );
}

const SCENES = { moodboard: Moodboard, billboard: Billboard, dartboard: Dartboard };

export default function PlanScene({ name }) {
  const Comp = SCENES[name] || Moodboard;
  return (
    <div className={`ps ps--${name}`} aria-hidden="true">
      <Comp />
    </div>
  );
}
