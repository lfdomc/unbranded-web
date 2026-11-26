import "./PlanScene.css";

/**
 * Escenas de los planes con paleta reducida: crema, arena y carbón cálido,
 * más UN solo acento por escena (terracota, ocre o azul pizarra).
 *  - magazine:  revista abierta con la marca en portada (presencia)
 *  - balloon:   globo aerostático subiendo sobre las nubes (crecimiento)
 *  - stopwatch: cronómetro de bronce marcando el tiempo exacto (performance)
 */
const CREAM = "#efe6d8";
const SAND = "#d6c4a8";
const DUNE = "#b8a283";
const CHAR = "#2a2622";
const SERIF = "Bodoni Moda Variable, Didot, serif";
const SANS = "Archivo Variable, Arial, sans-serif";

function Shadow({ id }) {
  return (
    <filter id={id} x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="12" />
    </filter>
  );
}

/* --------------------------------------------- Presencia: revista abierta */
function Magazine() {
  const A = "#c8674a"; // terracota
  const lines = (x, y, n, w) =>
    Array.from({ length: n }).map((_, i) => (
      <rect key={i} x={x} y={y + i * 14} width={w - ((i * 37) % 60)} height="5" rx="2.5" fill={DUNE} />
    ));
  return (
    <svg viewBox="0 0 800 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <Shadow id="mz-sh" />
        <linearGradient id="mz-table" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e4e6e7" />
          <stop offset="1" stopColor="#c3c7c9" />
        </linearGradient>
        <linearGradient id="mz-fold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="rgba(0,0,0,0)" />
          <stop offset="0.5" stopColor="rgba(0,0,0,0.22)" />
          <stop offset="1" stopColor="rgba(0,0,0,0)" />
        </linearGradient>
        <radialGradient id="mz-light" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="rgba(255,255,255,0.55)" />
          <stop offset="1" stopColor="rgba(255,240,215,0)" />
        </radialGradient>
      </defs>
      <rect width="800" height="700" fill="url(#mz-table)" />
      <rect width="800" height="700" fill="url(#mz-light)" />
      <g transform="translate(400 350) rotate(-7)">
        <rect x="-320" y="-200" width="640" height="420" fill="#000" opacity="0.28" filter="url(#mz-sh)" />
        {/* Página izquierda: foto a sangre */}
        <rect x="-310" y="-210" width="310" height="420" fill={CREAM} />
        <rect x="-290" y="-190" width="270" height="300" fill={SAND} />
        <circle cx="-155" cy="-60" r="70" fill={A} />
        <path d="M-290 60 Q-210 0 -150 40 T-20 20 V110 H-290 Z" fill={DUNE} />
        <path d="M-290 85 Q-200 50 -140 80 T-20 70 V110 H-290 Z" fill={CHAR} opacity="0.85" />
        <text x="-290" y="150" fill={CHAR} fontFamily={SERIF} fontStyle="italic" fontSize="22">La voz de tu marca</text>
        {lines(-290, 168, 3, 250)}
        {/* Página derecha: texto editorial */}
        <rect x="0" y="-210" width="310" height="420" fill="#f4ede2" />
        <text x="24" y="-150" fill={CHAR} fontFamily={SERIF} fontSize="54">Presencia</text>
        <rect x="24" y="-132" width="60" height="4" fill={A} />
        <text x="24" y="-100" fill={CHAR} fontFamily={SANS} fontSize="10" fontWeight="700" letterSpacing="2">EDICIÓN MENSUAL · 8 PIEZAS</text>
        {lines(24, -76, 6, 262)}
        <text x="24" y="30" fill={A} fontFamily={SERIF} fontSize="64">“</text>
        <text x="58" y="34" fill={CHAR} fontFamily={SERIF} fontStyle="italic" fontSize="20">Aparecer siempre,</text>
        <text x="58" y="60" fill={CHAR} fontFamily={SERIF} fontStyle="italic" fontSize="20">y siempre igual de bien.</text>
        {lines(24, 92, 6, 262)}
        <text x="286" y="196" textAnchor="end" fill={DUNE} fontFamily={SANS} fontSize="9">08</text>
        <rect x="-30" y="-210" width="60" height="420" fill="url(#mz-fold)" />
      </g>
      {/* Taza en la esquina */}
      <g transform="translate(110 590)">
        <ellipse cx="6" cy="14" rx="70" ry="20" fill="#000" opacity="0.25" filter="url(#mz-sh)" />
        <ellipse cx="0" cy="0" rx="64" ry="22" fill={CREAM} />
        <ellipse cx="0" cy="0" rx="52" ry="16" fill="#4a3526" />
        <ellipse cx="-12" cy="-4" rx="16" ry="4" fill="rgba(255,255,255,0.25)" />
      </g>
    </svg>
  );
}

/* --------------------------------------- Crecimiento: globo aerostático */
function Balloon() {
  const A = "#c99a3e"; // ocre
  const stripes = [];
  for (let i = 0; i < 8; i++) {
    const x1 = -150 + i * 37.5;
    stripes.push(
      <path key={i} d={`M${x1} -40 Q${x1 * 0.55} -230 0 -250 Q${(x1 + 37.5) * 0.55} -230 ${x1 + 37.5} -40 Q${(x1 + 18.75) * 0.6} 110 0 150 Z`}
        fill={i % 2 ? CREAM : A} opacity={i % 2 ? 1 : 0.95} />
    );
  }
  const cloud = (x, y, s, o, k) => (
    <g key={k} transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <ellipse cx="0" cy="0" rx="90" ry="34" fill="#ffffff" />
      <ellipse cx="-50" cy="-14" rx="50" ry="34" fill="#ffffff" />
      <ellipse cx="40" cy="-22" rx="56" ry="40" fill="#ffffff" />
      <ellipse cx="0" cy="12" rx="100" ry="20" fill="#b9bec1" opacity="0.45" />
    </g>
  );
  return (
    <svg viewBox="0 0 800 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <Shadow id="bl-sh" />
        <linearGradient id="bl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9cdd0" />
          <stop offset="0.6" stopColor="#dfe2e4" />
          <stop offset="1" stopColor="#eef0f1" />
        </linearGradient>
        <radialGradient id="bl-shade" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="rgba(255,255,255,0.25)" />
          <stop offset="0.6" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(0,0,0,0.35)" />
        </radialGradient>
      </defs>
      <rect width="800" height="700" fill="url(#bl-sky)" />
      {cloud(150, 590, 1.3, 0.9, "c1")}
      {cloud(620, 640, 1.6, 0.95, "c2")}
      {cloud(640, 200, 0.7, 0.45, "c3")}
      {cloud(130, 260, 0.55, 0.35, "c4")}
      {/* Globo pequeño lejano */}
      <g transform="translate(640 330) scale(0.22)" opacity="0.7">
        <ellipse cx="0" cy="-60" rx="150" ry="190" fill="#a7adb1" />
        <rect x="-26" y="190" width="52" height="40" fill={CHAR} />
      </g>
      {/* Globo principal */}
      <g transform="translate(390 330)">
        {stripes}
        <path d="M-150 -40 Q-150 -260 0 -250 Q150 -260 150 -40 Q110 110 0 150 Q-110 110 -150 -40 Z" fill="url(#bl-shade)" />
        <path d="M-40 140 L-30 196 M40 140 L30 196 M0 150 L0 196" stroke={CHAR} strokeWidth="2.5" />
        <rect x="-36" y="196" width="72" height="54" rx="6" fill="#5a4632" />
        <path d="M-36 210 H36 M-36 226 H36 M-36 240 H36" stroke="#3e3022" strokeWidth="2" />
        <rect x="-40" y="192" width="80" height="8" rx="3" fill={CHAR} />
      </g>
    </svg>
  );
}

/* ---------------------------------------- Performance: cronómetro */
function Stopwatch() {
  const A = "#4a6a8a"; // azul pizarra
  const cx = 400;
  const cy = 380;
  const ticks = [];
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    const big = i % 5 === 0;
    const r1 = big ? 166 : 176;
    ticks.push(
      <line key={i} x1={(cx + Math.sin(a) * r1).toFixed(2)} y1={(cy - Math.cos(a) * r1).toFixed(2)} x2={(cx + Math.sin(a) * 186).toFixed(2)} y2={(cy - Math.cos(a) * 186).toFixed(2)}
        stroke={CHAR} strokeWidth={big ? 4 : 1.6} />
    );
  }
  const nums = [60, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].map((n, i) => {
    const a = (i / 12) * Math.PI * 2;
    return (
      <text key={n} x={(cx + Math.sin(a) * 142).toFixed(2)} y={(cy - Math.cos(a) * 142 + 7).toFixed(2)} textAnchor="middle" fill={CHAR} fontFamily={SERIF} fontSize="20">{n}</text>
    );
  });
  const hand = (deg, len, w, c) => (
    <line x1={cx} y1={cy} x2={(cx + Math.sin((deg * Math.PI) / 180) * len).toFixed(2)} y2={(cy - Math.cos((deg * Math.PI) / 180) * len).toFixed(2)}
      stroke={c} strokeWidth={w} strokeLinecap="round" />
  );
  return (
    <svg viewBox="0 0 800 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <Shadow id="sw-sh" />
        <linearGradient id="sw-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eceeef" />
          <stop offset="1" stopColor="#c6cacc" />
        </linearGradient>
        <linearGradient id="sw-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6d3ad" />
          <stop offset="0.45" stopColor="#a98d5c" />
          <stop offset="0.7" stopColor="#d9c399" />
          <stop offset="1" stopColor="#6e5a38" />
        </linearGradient>
        <radialGradient id="sw-face" cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#f7f0e4" />
          <stop offset="1" stopColor="#ddd0bb" />
        </radialGradient>
        <linearGradient id="sw-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(255,255,255,0.35)" />
          <stop offset="0.4" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>
      <rect width="800" height="700" fill="url(#sw-bg)" />
      <ellipse cx={cx + 20} cy={cy + 40} rx="230" ry="220" fill="#000" opacity="0.3" filter="url(#sw-sh)" />
      {/* Corona y botones */}
      <rect x={cx - 26} y={cy - 262} width="52" height="34" rx="6" fill="url(#sw-brass)" />
      <rect x={cx - 34} y={cy - 278} width="68" height="20" rx="8" fill="url(#sw-brass)" />
      <circle cx={cx} cy={cy - 300} r="26" fill="none" stroke="url(#sw-brass)" strokeWidth="10" />
      <rect x={cx + 150} y={cy - 200} width="30" height="40" rx="5" fill="url(#sw-brass)" transform={`rotate(40 ${cx + 165} ${cy - 180})`} />
      {/* Caja */}
      <circle cx={cx} cy={cy} r="222" fill="url(#sw-brass)" />
      <circle cx={cx} cy={cy} r="204" fill="#8a7248" />
      <circle cx={cx} cy={cy} r="198" fill="url(#sw-face)" />
      {ticks}
      {nums}
      {/* Subesfera */}
      <circle cx={cx} cy={cy + 70} r="40" fill="none" stroke={DUNE} strokeWidth="1.5" />
      {hand(120, 30, 3, CHAR)}
      <text x={cx} y={cy - 60} textAnchor="middle" fill={DUNE} fontFamily={SANS} fontSize="11" fontWeight="700" letterSpacing="3">UNBRANDED</text>
      {/* Arco del tiempo medido */}
      <path d={`M${cx} ${cy - 120} A120 120 0 0 1 ${(cx + 120 * Math.sin(1.9)).toFixed(2)} ${(cy - 120 * Math.cos(1.9)).toFixed(2)}`} fill="none" stroke={A} strokeWidth="8" opacity="0.55" />
      {hand(109, 150, 4, A)}
      {hand(-70, 100, 7, CHAR)}
      <circle cx={cx} cy={cy} r="12" fill={CHAR} />
      <circle cx={cx} cy={cy} r="5" fill={A} />
      <circle cx={cx} cy={cy} r="198" fill="url(#sw-glass)" />
    </svg>
  );
}

const SCENES = { magazine: Magazine, balloon: Balloon, stopwatch: Stopwatch };

export default function PlanScene({ name }) {
  const Comp = SCENES[name] || Magazine;
  return (
    <div className={`ps ps--${name}`} aria-hidden="true">
      <Comp />
    </div>
  );
}
