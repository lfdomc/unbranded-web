import Device from "./Device";

/**
 * Escenas realistas (SVG con luz, volumen y profundidad) para las tarjetas de
 * proyectos mientras llegan las fotos reales. Se recortan como una foto
 * (xMidYMid slice) para llenar la tarjeta.
 */

function Bokeh({ items }) {
  return (
    <g filter="url(#sc-blur)">
      {items.map(([x, y, r, c, o], i) => <circle key={i} cx={x} cy={y} r={r} fill={c} opacity={o} />)}
    </g>
  );
}

function CommonDefs() {
  return (
    <defs>
      <filter id="sc-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
      <filter id="sc-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" /></filter>
      <filter id="sc-shadow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18" /></filter>
    </defs>
  );
}

/* ---------------------------------------------------- La Barra: cóctel */
function Cocktail() {
  return (
    <svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <CommonDefs />
      <defs>
        <linearGradient id="ck-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d2224" />
          <stop offset="0.65" stopColor="#081112" />
          <stop offset="1" stopColor="#030505" />
        </linearGradient>
        <linearGradient id="ck-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2a1d" />
          <stop offset="0.08" stopColor="#1e140d" />
          <stop offset="1" stopColor="#0b0705" />
        </linearGradient>
        <linearGradient id="ck-drink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffc178" />
          <stop offset="0.5" stopColor="#f07d4a" />
          <stop offset="1" stopColor="#b8332f" />
        </linearGradient>
        <linearGradient id="ck-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="rgba(255,255,255,0.35)" />
          <stop offset="0.2" stopColor="rgba(255,255,255,0.05)" />
          <stop offset="0.8" stopColor="rgba(255,255,255,0.04)" />
          <stop offset="1" stopColor="rgba(255,255,255,0.28)" />
        </linearGradient>
        <radialGradient id="ck-glow" cx="0.5" cy="0.45" r="0.5">
          <stop offset="0" stopColor="rgba(255,170,100,0.35)" />
          <stop offset="1" stopColor="rgba(255,170,100,0)" />
        </radialGradient>
      </defs>
      <rect width="800" height="1000" fill="url(#ck-bg)" />
      {/* Estante de botellas desenfocado */}
      <g filter="url(#sc-soft)" opacity="0.55">
        <rect x="0" y="330" width="800" height="10" fill="#2a3a3b" />
        {[40, 110, 175, 250, 330, 420, 500, 575, 650, 720].map((x, i) => (
          <path key={x} d={`M${x} 330v-${110 + (i % 3) * 30}c0-14 10-20 10-34v-30h16v30c0 14 10 20 10 34v${110 + (i % 3) * 30}z`}
            fill={["#1d5c55", "#5a3a22", "#2b4a6b", "#6b2a2a", "#3d5a3a"][i % 5]} />
        ))}
      </g>
      <Bokeh items={[[120, 120, 40, "#ffb36b", 0.55], [300, 80, 26, "#7DE2D2", 0.5], [520, 140, 48, "#ffcf8a", 0.45], [700, 90, 30, "#ff8a6b", 0.5], [640, 260, 22, "#7DE2D2", 0.4], [60, 260, 28, "#ffd9a0", 0.35]]} />
      <circle cx="400" cy="520" r="300" fill="url(#ck-glow)" />
      {/* Barra */}
      <rect x="0" y="770" width="800" height="230" fill="url(#ck-bar)" />
      <rect x="0" y="770" width="800" height="3" fill="rgba(255,210,160,0.45)" />
      <ellipse cx="400" cy="790" rx="190" ry="16" fill="#000" opacity="0.7" filter="url(#sc-shadow)" />
      {/* Reflejo en la barra */}
      <g opacity="0.18" transform="translate(0 1560) scale(1 -1)">
        <path d="M250 470 C255 620 545 620 550 470 Z" fill="url(#ck-drink)" />
      </g>
      {/* Copa */}
      <path d="M396 615 V770 M404 615 V770" stroke="rgba(255,255,255,0.35)" strokeWidth="5" />
      <path d="M392 620 C394 690 395 740 396 768 H404 C405 740 406 690 408 620 Z" fill="rgba(255,255,255,0.12)" />
      <ellipse cx="400" cy="778" rx="105" ry="14" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
      <path d="M240 455 C245 600 555 600 560 455 Z" fill="rgba(255,255,255,0.06)" />
      <path d="M262 490 C272 590 528 590 538 490 Z" fill="url(#ck-drink)" />
      <ellipse cx="400" cy="490" rx="138" ry="17" fill="#ffd29a" opacity="0.9" />
      <ellipse cx="400" cy="490" rx="120" ry="11" fill="#ffe7c4" opacity="0.6" />
      <path d="M240 455 C245 600 555 600 560 455" fill="none" stroke="url(#ck-glass)" strokeWidth="4" />
      <ellipse cx="400" cy="455" rx="160" ry="22" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2.5" />
      <path d="M268 470 C276 540 300 575 340 590" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="6" strokeLinecap="round" />
      {/* Cáscara de naranja en espiral */}
      <path d="M520 448 C560 430 590 450 580 480 C572 505 540 500 548 478 C556 460 590 470 600 500" fill="none" stroke="#f29a3a" strokeWidth="9" strokeLinecap="round" />
      <path d="M520 448 C560 430 590 450 580 480" fill="none" stroke="#ffd08a" strokeWidth="3" strokeLinecap="round" />
      {/* Gotas de condensación */}
      {[[300, 520, 3], [330, 548, 2.4], [470, 530, 2.8], [500, 552, 2], [420, 565, 2.2]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="rgba(255,255,255,0.7)" />
      ))}
    </svg>
  );
}

/* ---------------------------------------------- Kntina: botella en góndola */
function Shelf() {
  return (
    <svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <CommonDefs />
      <defs>
        <linearGradient id="sh-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dfe9e7" />
          <stop offset="1" stopColor="#9fb3b1" />
        </linearGradient>
        <linearGradient id="sh-board" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5f7f6" />
          <stop offset="1" stopColor="#b7c3c1" />
        </linearGradient>
        <linearGradient id="sh-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="rgba(210,240,235,0.55)" />
          <stop offset="0.25" stopColor="rgba(255,255,255,0.9)" />
          <stop offset="0.45" stopColor="rgba(200,230,225,0.35)" />
          <stop offset="1" stopColor="rgba(120,160,155,0.6)" />
        </linearGradient>
        <linearGradient id="sh-liquid" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="rgba(230,250,246,0.7)" />
          <stop offset="0.3" stopColor="rgba(255,255,255,0.95)" />
          <stop offset="1" stopColor="rgba(170,210,204,0.7)" />
        </linearGradient>
        <linearGradient id="sh-label" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#13292b" />
          <stop offset="1" stopColor="#07090b" />
        </linearGradient>
        <linearGradient id="sh-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(255,255,255,0.7)" />
          <stop offset="1" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>
      <rect width="800" height="1000" fill="url(#sh-wall)" />
      <rect width="800" height="200" fill="url(#sh-light)" />
      {/* Estante superior e inferior desenfocados */}
      <g filter="url(#sc-soft)">
        {[0, 1].map((row) => {
          const y = row === 0 ? 230 : 960;
          return (
            <g key={row}>
              {Array.from({ length: 9 }).map((_, i) => (
                <rect key={i} x={20 + i * 90} y={y - 150} width="60" height="150" rx="10"
                  fill={["#c94a3a", "#2f6b8a", "#e2b04a", "#3d8a5a", "#8a3d6b"][(i + row) % 5]} opacity="0.75" />
              ))}
              <rect x="0" y={y} width="800" height="24" fill="url(#sh-board)" />
            </g>
          );
        })}
      </g>
      {/* Repisa principal */}
      <rect x="0" y="770" width="800" height="34" fill="url(#sh-board)" />
      <rect x="0" y="804" width="800" height="30" fill="#ffffff" />
      <rect x="0" y="804" width="800" height="3" fill="#7DE2D2" />
      {/* Botellas Kntina */}
      {[180, 400, 620].map((cx, i) => {
        const s = i === 1 ? 1 : 0.86;
        const baseY = 770;
        return (
          <g key={cx} transform={`translate(${cx} ${baseY}) scale(${s}) translate(${-cx} ${-baseY})`} opacity={i === 1 ? 1 : 0.9}>
            <ellipse cx={cx} cy={baseY - 2} rx="70" ry="10" fill="#000" opacity="0.35" filter="url(#sc-soft)" />
            <path d={`M${cx - 22} 300 h44 v70 c0 30 48 44 48 90 v290 a20 20 0 0 1 -20 20 h-100 a20 20 0 0 1 -20 -20 v-290 c0 -46 48 -60 48 -90 z`} fill="url(#sh-glass)" stroke="rgba(80,120,115,0.6)" strokeWidth="2" />
            <path d={`M${cx - 60} 520 h120 v240 a12 12 0 0 1 -12 12 h-96 a12 12 0 0 1 -12 -12 z`} fill="url(#sh-liquid)" opacity="0.65" />
            <rect x={cx - 24} y="270" width="48" height="40" rx="6" fill="#0b1112" />
            <rect x={cx - 24} y="300" width="48" height="6" fill="#7DE2D2" />
            {/* Etiqueta */}
            <rect x={cx - 66} y="560" width="132" height="150" rx="6" fill="url(#sh-label)" />
            <rect x={cx - 66} y="560" width="132" height="6" fill="#7DE2D2" />
            <text x={cx} y="615" textAnchor="middle" fill="#F5F5F5" fontFamily="Bodoni Moda Variable, Didot, serif" fontSize="28">Kntina</text>
            <text x={cx} y="640" textAnchor="middle" fill="#7DE2D2" fontFamily="Archivo Variable, Arial, sans-serif" fontSize="10" letterSpacing="3">GUARO CANTINA</text>
            <line x1={cx - 40} y1="660" x2={cx + 40} y2="660" stroke="rgba(245,245,245,0.3)" />
            <text x={cx} y="685" textAnchor="middle" fill="rgba(245,245,245,0.6)" fontFamily="Archivo Variable, Arial, sans-serif" fontSize="9">750 ml</text>
            <path d={`M${cx - 52} 420 C${cx - 58} 520 ${cx - 58} 640 ${cx - 50} 740`} fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="7" strokeLinecap="round" />
          </g>
        );
      })}
      {/* Etiqueta de precio / oferta */}
      <g transform="translate(470 808) rotate(-4)">
        <rect width="150" height="64" rx="6" fill="#f2c94c" />
        <text x="16" y="28" fill="#101216" fontFamily="Archivo Variable, Arial, sans-serif" fontSize="16" fontWeight="800">OFERTA</text>
        <text x="16" y="50" fill="#101216" fontFamily="Archivo Variable, Arial, sans-serif" fontSize="11">Disponible en tienda</text>
      </g>
    </svg>
  );
}

/* --------------------------------------------- Tu marca: celular con feed */
function NextPhone() {
  return (
    <div className="scene__phone">
      <Device name="phone" mode="display" />
    </div>
  );
}

const SCENES = { cocktail: Cocktail, bottle: Shelf, phone: NextPhone };

export default function Scene({ name }) {
  const Comp = SCENES[name] || Cocktail;
  return <Comp />;
}
