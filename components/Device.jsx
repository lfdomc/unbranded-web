/**
 * Dispositivos realistas (SVG con volumen, brillos y sombras) para cada servicio.
 *  - mode="display": el aparato con su pantalla encendida mostrando contenido.
 *  - mode="portal":  el mismo aparato con la pantalla HUECA; a través de ella se
 *    ve la sección nueva durante la transición (ver Services.jsx).
 * GEOMETRY describe el viewBox y la "ventana" (pantalla o lente) de cada uno.
 */

export const GEOMETRY = {
  monitor: { vb: [640, 500], win: { type: "rect", x: 22, y: 22, w: 596, h: 336, r: 4 } },
  cinema: { vb: [720, 470], win: { type: "circle", cx: 330, cy: 250, r: 70 } },
  phone: { vb: [300, 600], win: { type: "rect", x: 14, y: 14, w: 272, h: 572, r: 34 } },
  tv: { vb: [720, 470], win: { type: "rect", x: 12, y: 12, w: 696, h: 392, r: 3 } },
  laptop: { vb: [720, 440], win: { type: "rect", x: 122, y: 20, w: 476, h: 298, r: 4 } },
  // Origen de transiciones de color (no son pantallas)
  mic: { vb: [300, 540], win: { type: "circle", cx: 150, cy: 96, r: 54 } },
  spotlight: { vb: [360, 380], win: { type: "circle", cx: 180, cy: 226, r: 70 } },
};

const FONT = "Archivo Variable, Arial, sans-serif";
const SERIF = "Bodoni Moda Variable, Didot, serif";
const MINT = "#7DE2D2";

/** Rectángulo redondeado como path (para combinar con evenodd). */
const rr = (x, y, w, h, r) =>
  `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
const ring = (cx, cy, r) => `M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}Z`;
const winPath = (w) => (w.type === "circle" ? ring(w.cx, w.cy, w.r) : rr(w.x, w.y, w.w, w.h, w.r));

function teeth(cx, cy, r1, r2, n) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    d += `M${(cx + Math.cos(a) * r1).toFixed(1)} ${(cy + Math.sin(a) * r1).toFixed(1)}L${(cx + Math.cos(a) * r2).toFixed(1)} ${(cy + Math.sin(a) * r2).toFixed(1)}`;
  }
  return d;
}

/* ---------------------------------------------------------------- defs */
function Defs({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-alu`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4a5257" />
        <stop offset="0.08" stopColor="#2c3236" />
        <stop offset="1" stopColor="#15191b" />
      </linearGradient>
      <linearGradient id={`${id}-aluH`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#262b2e" />
        <stop offset="0.5" stopColor="#5d666b" />
        <stop offset="1" stopColor="#262b2e" />
      </linearGradient>
      <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#5a6368" />
        <stop offset="0.35" stopColor="#252b2e" />
        <stop offset="0.7" stopColor="#3b4347" />
        <stop offset="1" stopColor="#14181a" />
      </linearGradient>
      <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#30373b" />
        <stop offset="1" stopColor="#0f1213" />
      </linearGradient>
      <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#12191b" />
        <stop offset="1" stopColor="#030505" />
      </linearGradient>
      <linearGradient id={`${id}-glare`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="rgba(255,255,255,0.14)" />
        <stop offset="0.45" stopColor="rgba(255,255,255,0.03)" />
        <stop offset="1" stopColor="rgba(255,255,255,0)" />
      </linearGradient>
      <linearGradient id={`${id}-scr`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#13292b" />
        <stop offset="1" stopColor="#07090b" />
      </linearGradient>
      <linearGradient id={`${id}-mint`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#b7f4ea" />
        <stop offset="1" stopColor="#3a9d90" />
      </linearGradient>
      <linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="rgba(125,226,210,0.45)" />
        <stop offset="1" stopColor="rgba(125,226,210,0)" />
      </linearGradient>
      <radialGradient id={`${id}-lens`} cx="0.4" cy="0.35" r="0.75">
        <stop offset="0" stopColor="#1f3a40" />
        <stop offset="0.55" stopColor="#081012" />
        <stop offset="0.85" stopColor="#2a2350" />
        <stop offset="1" stopColor="#0b0e10" />
      </radialGradient>
      <filter id={`${id}-shadow`} x="-20%" y="-50%" width="140%" height="200%">
        <feGaussianBlur stdDeviation="8" />
      </filter>
    </defs>
  );
}

/** Cristal que cubre la ventana en modo portal (pantalla apagada). */
function Glass({ id, win }) {
  return (
    <g className="dev__glass">
      <path d={winPath(win)} fill={`url(#${id}-glass)`} />
      <path d={winPath(win)} fill={`url(#${id}-glare)`} />
    </g>
  );
}

/* ---------------------------------------------------------- pantallas */
function MonitorScreen({ id }) {
  const cols = [
    { x: 112, t: "Audiencias", n: 3 },
    { x: 280, t: "Mensajes", n: 2 },
    { x: 448, t: "Canales", n: 3 },
  ];
  return (
    <g>
      <rect x="22" y="22" width="596" height="336" fill={`url(#${id}-scr)`} />
      <rect x="22" y="22" width="596" height="20" fill="#101f20" />
      {[34, 46, 58].map((cx, i) => <circle key={cx} cx={cx} cy="32" r="3.5" fill={i === 2 ? MINT : "#3b4a4b"} />)}
      <rect x="22" y="42" width="76" height="316" fill="#0c1718" />
      {[66, 88, 110, 132, 154].map((y, i) => (
        <rect key={y} x="34" y={y} width={i === 0 ? 50 : 40} height="7" rx="3.5" fill={i === 0 ? MINT : "#2a3a3b"} />
      ))}
      <text x="112" y="70" fill="#F5F5F5" fontFamily={SERIF} fontSize="18">Plan de campaña</text>
      <text x="112" y="86" fill="#8fa3a2" fontFamily={FONT} fontSize="8">Marzo · Lanzamiento</text>
      {cols.map((c) => (
        <g key={c.t}>
          <text x={c.x} y="110" fill="#c9d6d5" fontFamily={FONT} fontSize="8.5" fontWeight="600">{c.t.toUpperCase()}</text>
          {Array.from({ length: c.n }).map((_, k) => (
            <g key={k}>
              <rect x={c.x} y={118 + k * 46} width="156" height="38" rx="5" fill="#142729" stroke="#21393b" />
              <rect x={c.x} y={118 + k * 46} width="3" height="38" rx="1.5" fill={k === 0 ? MINT : "#3a9d90"} />
              <rect x={c.x + 12} y={128 + k * 46} width={90 - k * 14} height="6" rx="3" fill="#d7e3e2" />
              <rect x={c.x + 12} y={140 + k * 46} width={120 - k * 10} height="5" rx="2.5" fill="#4b5f60" />
            </g>
          ))}
        </g>
      ))}
      <text x="112" y="282" fill="#c9d6d5" fontFamily={FONT} fontSize="8.5" fontWeight="600">CALENDARIO</text>
      {Array.from({ length: 14 }).map((_, k) => (
        <rect key={k} x={112 + k * 35} y="290" width="30" height="26" rx="4"
          fill={[1, 4, 6, 9, 12].includes(k) ? MINT : "#142729"} opacity={[1, 4, 6, 9, 12].includes(k) ? 0.85 : 1} />
      ))}
      <rect x="112" y="326" width="350" height="6" rx="3" fill="#1d3436" />
      <rect x="112" y="326" width="230" height="6" rx="3" fill={MINT} />
    </g>
  );
}

function PhoneScreen({ id }) {
  const tiles = Array.from({ length: 12 });
  return (
    <g>
      <path d={rr(14, 14, 272, 572, 34)} fill="#07090b" />
      <text x="40" y="44" fill="#F5F5F5" fontFamily={FONT} fontSize="13" fontWeight="600">9:41</text>
      <rect x="236" y="34" width="22" height="11" rx="3" fill="none" stroke="#F5F5F5" strokeWidth="1.4" />
      <rect x="238" y="36" width="15" height="7" rx="1.5" fill="#F5F5F5" />
      <circle cx="58" cy="100" r="30" fill={`url(#${id}-mint)`} />
      <circle cx="58" cy="100" r="34" fill="none" stroke={MINT} strokeWidth="2" />
      <text x="58" y="106" textAnchor="middle" fill="#101216" fontFamily={SERIF} fontSize="22">U</text>
      {[["24", "posts"], ["1,2 k", "seguidores"], ["180", "siguiendo"]].map(([n, l], i) => (
        <g key={l}>
          <text x={128 + i * 54} y="98" textAnchor="middle" fill="#F5F5F5" fontFamily={FONT} fontSize="13" fontWeight="700">{n}</text>
          <text x={128 + i * 54} y="112" textAnchor="middle" fill="#8fa3a2" fontFamily={FONT} fontSize="7.5">{l}</text>
        </g>
      ))}
      <text x="28" y="152" fill="#F5F5F5" fontFamily={FONT} fontSize="11" fontWeight="700">@tumarca</text>
      <rect x="28" y="160" width="150" height="5" rx="2.5" fill="#4b5f60" />
      <rect x="28" y="172" width="244" height="24" rx="6" fill="#142729" />
      <text x="150" y="188" textAnchor="middle" fill="#F5F5F5" fontFamily={FONT} fontSize="9" fontWeight="600">Seguir</text>
      {tiles.map((_, k) => {
        const x = 16 + (k % 3) * 90;
        const y = 208 + Math.floor(k / 3) * 90;
        const reel = k % 4 === 0;
        return (
          <g key={k}>
            <rect x={x} y={y} width="88" height="88" fill={reel ? `url(#${id}-mint)` : k % 2 ? "#13292b" : "#1d3a3c"} />
            {reel ? <path d={`M${x + 70} ${y + 8}l7 4.5l-7 4.5z`} fill="#101216" /> : null}
            {k % 3 === 1 ? <circle cx={x + 44} cy={y + 50} r="16" fill="rgba(125,226,210,0.35)" /> : null}
          </g>
        );
      })}
      <rect x="14" y="548" width="272" height="38" fill="#07090b" />
      {[50, 100, 150, 200, 250].map((x) => <circle key={x} cx={x} cy="566" r="5" fill={x === 150 ? MINT : "#5c6e6f"} />)}
      <path d="M232 470c-14-10-17-17-13-22c3-4 9-4 13 1c4-5 10-5 13-1c4 5 1 12-13 22z" fill="#ff5a7a" />
    </g>
  );
}

function TvScreen({ id }) {
  return (
    <g>
      <rect x="12" y="12" width="696" height="392" fill={`url(#${id}-scr)`} />
      <circle cx="520" cy="210" r="170" fill="rgba(125,226,210,0.12)" />
      <circle cx="520" cy="210" r="110" fill="rgba(125,226,210,0.14)" />
      {/* producto */}
      <path d="M500 110h40v34c0 14 30 22 30 52v120a12 12 0 0 1-12 12h-76a12 12 0 0 1-12-12V196c0-30 30-38 30-52z" fill={`url(#${id}-mint)`} />
      <rect x="486" y="226" width="68" height="52" rx="4" fill="#101216" />
      <text x="520" y="257" textAnchor="middle" fill={MINT} fontFamily={SERIF} fontSize="16">U</text>
      <rect x="498" y="104" width="44" height="12" rx="3" fill="#2a3a3b" />
      <text x="56" y="150" fill="#F5F5F5" fontFamily={SERIF} fontSize="44">Tu marca,</text>
      <text x="56" y="198" fill="#F5F5F5" fontFamily={SERIF} fontSize="44" fontStyle="italic">en todas partes.</text>
      <rect x="56" y="222" width="230" height="7" rx="3.5" fill="#4b5f60" />
      <rect x="56" y="238" width="180" height="7" rx="3.5" fill="#4b5f60" />
      <rect x="56" y="268" width="150" height="40" fill={MINT} />
      <text x="131" y="293" textAnchor="middle" fill="#101216" fontFamily={FONT} fontSize="14" fontWeight="700">Ver más</text>
      <rect x="28" y="28" width="38" height="20" rx="3" fill="#f2c94c" />
      <text x="47" y="42" textAnchor="middle" fill="#101216" fontFamily={FONT} fontSize="10" fontWeight="700">AD</text>
      <rect x="560" y="346" width="132" height="34" fill="rgba(0,0,0,0.55)" stroke="rgba(255,255,255,0.35)" />
      <text x="618" y="368" textAnchor="middle" fill="#F5F5F5" fontFamily={FONT} fontSize="12">Omitir anuncio</text>
      <path d="M672 357l9 6l-9 6z" fill="#F5F5F5" />
      <rect x="12" y="398" width="696" height="6" fill="rgba(255,255,255,0.2)" />
      <rect x="12" y="398" width="250" height="6" fill="#f2c94c" />
    </g>
  );
}

function LaptopScreen({ id }) {
  const x0 = 122;
  const y0 = 20;
  return (
    <g>
      <rect x={x0} y={y0} width="476" height="298" fill={`url(#${id}-scr)`} />
      <text x={x0 + 18} y={y0 + 30} fill="#F5F5F5" fontFamily={SERIF} fontSize="16">Unbranded Intelligence</text>
      <rect x={x0 + 360} y={y0 + 16} width="98" height="20" rx="10" fill="#142729" />
      <text x={x0 + 409} y={y0 + 30} textAnchor="middle" fill={MINT} fontFamily={FONT} fontSize="8.5">Últimos 30 días</text>
      {["Inversión", "Consultas", "Ventas"].map((t, i) => (
        <g key={t}>
          <rect x={x0 + 18 + i * 150} y={y0 + 46} width="140" height="56" rx="6" fill="#142729" stroke="#21393b" />
          <text x={x0 + 30 + i * 150} y={y0 + 64} fill="#8fa3a2" fontFamily={FONT} fontSize="8">{t.toUpperCase()}</text>
          <rect x={x0 + 30 + i * 150} y={y0 + 74} width={60 + i * 8} height="12" rx="3" fill="#d7e3e2" />
          <path d={`M${x0 + 110 + i * 150} ${y0 + 92}l8-8l6 4l10-12`} fill="none" stroke={MINT} strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      <rect x={x0 + 18} y={y0 + 112} width="290" height="168" rx="6" fill="#0d1a1b" stroke="#21393b" />
      <path d={`M${x0 + 30} ${y0 + 250} C${x0 + 70} ${y0 + 238} ${x0 + 90} ${y0 + 200} ${x0 + 130} ${y0 + 206} S${x0 + 200} ${y0 + 170} ${x0 + 240} ${y0 + 150} S${x0 + 280} ${y0 + 136} ${x0 + 296} ${y0 + 128} V${y0 + 270} H${x0 + 30} Z`} fill={`url(#${id}-area)`} />
      <path d={`M${x0 + 30} ${y0 + 250} C${x0 + 70} ${y0 + 238} ${x0 + 90} ${y0 + 200} ${x0 + 130} ${y0 + 206} S${x0 + 200} ${y0 + 170} ${x0 + 240} ${y0 + 150} S${x0 + 280} ${y0 + 136} ${x0 + 296} ${y0 + 128}`} fill="none" stroke={MINT} strokeWidth="2.4" />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={x0 + 30} x2={x0 + 296} y1={y0 + 140 + k * 34} y2={y0 + 140 + k * 34} stroke="#1a2e30" />)}
      <rect x={x0 + 318} y={y0 + 112} width="140" height="168" rx="6" fill="#0d1a1b" stroke="#21393b" />
      <text x={x0 + 330} y={y0 + 130} fill="#8fa3a2" fontFamily={FONT} fontSize="8">EMBUDO</text>
      {[["Anuncio", 116], ["Visita", 92], ["Consulta", 66], ["Venta", 40]].map(([t, w], k) => (
        <g key={t}>
          <rect x={x0 + 330} y={y0 + 140 + k * 34} width={w} height="20" rx="3" fill={k === 3 ? MINT : "#1f4a47"} />
          <text x={x0 + 334} y={y0 + 154 + k * 34} fill={k === 3 ? "#101216" : "#d7e3e2"} fontFamily={FONT} fontSize="8">{t}</text>
        </g>
      ))}
    </g>
  );
}

/* ---------------------------------------------------------- aparatos */
function Monitor({ id, portal }) {
  const g = GEOMETRY.monitor;
  return (
    <>
      <ellipse cx="320" cy="488" rx="230" ry="10" fill="#000" opacity="0.6" filter={`url(#${id}-shadow)`} />
      <path d="M284 390 L356 390 L374 470 L266 470 Z" fill={`url(#${id}-aluH)`} />
      <path d={rr(192, 464, 256, 20, 10)} fill={`url(#${id}-aluH)`} />
      <path d={rr(192, 464, 256, 4, 2)} fill="rgba(255,255,255,0.25)" />
      <path d={`${rr(0, 0, 640, 396, 18)} ${winPath(g.win)}`} fill={`url(#${id}-alu)`} fillRule="evenodd" />
      <path d={`${rr(8, 8, 624, 360, 10)} ${winPath(g.win)}`} fill="#040505" fillRule="evenodd" />
      <path d="M20 1.5 H620" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
      <circle cx="320" cy="382" r="4" fill={MINT} opacity="0.8" />
      {portal ? <Glass id={id} win={g.win} /> : <MonitorScreen id={id} />}
      {!portal ? <path d={winPath(g.win)} fill={`url(#${id}-glare)`} /> : null}
    </>
  );
}

function Cinema({ id, portal }) {
  const g = GEOMETRY.cinema;
  const { cx, cy } = g.win;
  return (
    <>
      <ellipse cx="350" cy="448" rx="300" ry="12" fill="#000" opacity="0.6" filter={`url(#${id}-shadow)`} />
      {/* Barras (rods) y placa base */}
      <path d={rr(110, 396, 470, 10, 5)} fill={`url(#${id}-aluH)`} />
      <path d={rr(110, 412, 470, 10, 5)} fill={`url(#${id}-aluH)`} />
      <path d={rr(380, 380, 200, 18, 4)} fill="#1b2023" />
      {/* Cuerpo: en modo portal una máscara le abre el hueco del lente (no tapa la sección) */}
      {portal ? (
        <mask id={`${id}-bodyhole`} maskUnits="userSpaceOnUse" x="0" y="0" width="720" height="470">
          <rect width="720" height="470" fill="#fff" />
          <circle cx={cx} cy={cy} r="72" fill="#000" />
        </mask>
      ) : null}
      <path d={rr(360, 120, 200, 262, 14)} fill={`url(#${id}-body)`} mask={portal ? `url(#${id}-bodyhole)` : undefined} />
      {Array.from({ length: 9 }).map((_, k) => (
        <path key={k} d={rr(500, 150 + k * 22, 44, 8, 4)} fill="#0a0c0d" />
      ))}
      <circle cx="534" cy="134" r="5" fill="#ff4d4d" />
      <text x="384" y="364" fill="rgba(245,245,245,0.55)" fontFamily={FONT} fontSize="11" letterSpacing="2">UNBRANDED CINE 8K</text>
      {/* Asa superior */}
      <path d={rr(380, 52, 190, 22, 8)} fill={`url(#${id}-metal)`} />
      <path d="M396 74 V120 M554 74 V120" stroke="#2b3236" strokeWidth="14" />
      {/* Monitor lateral */}
      <path d="M560 200 H600" stroke="#2b3236" strokeWidth="10" />
      <path d={rr(588, 140, 124, 86, 8)} fill="#0b0e0f" stroke="#3b4347" strokeWidth="2" />
      <rect x="596" y="148" width="108" height="64" fill={`url(#${id}-scr)`} />
      <circle cx="606" cy="158" r="3.5" fill="#ff4d4d" />
      <text x="613" y="161" fill="#F5F5F5" fontFamily={FONT} fontSize="7">REC</text>
      <text x="650" y="206" textAnchor="middle" fill={MINT} fontFamily={FONT} fontSize="8">00:12:48:06</text>
      {/* Matte box */}
      <path d="M200 108 H460 L430 136 H230 Z" fill="#14181a" />
      <path d="M200 392 H460 L430 364 H230 Z" fill="#14181a" />
      <path d="M186 122 V378 L214 350 V150 Z" fill="#111416" />
      <path d={`${rr(204, 124, 252, 252, 14)} ${ring(cx, cy, 112)}`} fill="#0c0f10" fillRule="evenodd" />
      {/* Barril del lente con engranaje de enfoque */}
      <path d={`${ring(cx, cy, 112)} ${winPath(g.win)}`} fill={`url(#${id}-metal)`} fillRule="evenodd" />
      <path d={teeth(cx, cy, 100, 111, 90)} stroke="#0b0d0e" strokeWidth="2.2" />
      <circle cx={cx} cy={cy} r="99" fill="none" stroke="rgba(255,255,255,0.18)" />
      <path d={`${ring(cx, cy, 92)} ${winPath(g.win)}`} fill="#0d1112" fillRule="evenodd" />
      <circle cx={cx} cy={cy} r="84" fill="none" stroke="rgba(245,245,245,0.25)" strokeWidth="0.8" />
      {["∞", "10", "5", "3", "2", "1.2"].map((t, i) => {
        const a = (-150 + i * 22) * (Math.PI / 180);
        return <text key={t} x={(cx + Math.cos(a) * 80).toFixed(1)} y={(cy + Math.sin(a) * 80 + 3).toFixed(1)} textAnchor="middle" fill="rgba(245,245,245,0.6)" fontFamily={FONT} fontSize="7">{t}</text>;
      })}
      <circle cx={cx} cy={cy} r="72" fill="none" stroke={MINT} strokeWidth="1.5" opacity="0.8" />
      {portal ? (
        <>
          <clipPath id={`${id}-iris`}><circle cx={cx} cy={cy} r="70" /></clipPath>
          <Glass id={id} win={g.win} />
          {/* Diafragma real: 7 láminas que se abren desde el borde del lente */}
          <g clipPath={`url(#${id}-iris)`}>
            {Array.from({ length: 7 }).map((_, k) => (
              <g key={k} transform={`rotate(${k * (360 / 7)} ${cx} ${cy})`}>
                <path className="dev__blade" d={`M${cx} ${cy - 72} L${cx + 54} ${cy - 40} L${cx + 8} ${cy + 8} Z`}
                  fill="#0a0e0f" stroke="rgba(125,226,210,0.35)" strokeWidth="0.8" />
              </g>
            ))}
          </g>
        </>
      ) : (
        <g>
          <circle cx={cx} cy={cy} r="70" fill={`url(#${id}-lens)`} />
          {Array.from({ length: 7 }).map((_, k) => (
            <path key={k} transform={`rotate(${k * (360 / 7)} ${cx} ${cy})`} d={`M${cx} ${cy - 30} L${cx + 26} ${cy - 15} L${cx + 6} ${cy - 2} Z`} fill="#050707" stroke="rgba(125,226,210,0.25)" strokeWidth="0.6" />
          ))}
          <circle cx={cx} cy={cy} r="14" fill="#020303" />
          <path d={`M${cx - 48} ${cy - 30} A56 56 0 0 1 ${cx - 12} ${cy - 54}`} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="4" strokeLinecap="round" />
          <circle cx={cx - 28} cy={cy - 30} r="4" fill="rgba(255,255,255,0.35)" />
        </g>
      )}
    </>
  );
}

function Phone({ id, portal }) {
  const g = GEOMETRY.phone;
  return (
    <>
      <path d={rr(-3, 120, 6, 34, 3)} fill={`url(#${id}-metal)`} />
      <path d={rr(-3, 166, 6, 56, 3)} fill={`url(#${id}-metal)`} />
      <path d={rr(297, 180, 6, 80, 3)} fill={`url(#${id}-metal)`} />
      <path d={`${rr(0, 0, 300, 600, 46)} ${winPath(g.win)}`} fill={`url(#${id}-metal)`} fillRule="evenodd" />
      <path d={`${rr(5, 5, 290, 590, 41)} ${winPath(g.win)}`} fill="#020303" fillRule="evenodd" />
      {portal ? <Glass id={id} win={g.win} /> : <PhoneScreen id={id} />}
      <path d={rr(116, 26, 68, 20, 10)} fill="#000" />
      <circle cx="170" cy="36" r="4" fill="#0e1b2e" />
      {!portal ? <path d={winPath(g.win)} fill={`url(#${id}-glare)`} /> : null}
    </>
  );
}

function Tv({ id, portal }) {
  const g = GEOMETRY.tv;
  return (
    <>
      <ellipse cx="360" cy="460" rx="300" ry="9" fill="#000" opacity="0.6" filter={`url(#${id}-shadow)`} />
      <path d="M120 412 L96 458 H156 L146 412 Z" fill={`url(#${id}-aluH)`} />
      <path d="M574 412 L564 458 H624 L600 412 Z" fill={`url(#${id}-aluH)`} />
      <path d={`${rr(0, 0, 720, 418, 6)} ${winPath(g.win)}`} fill="#0a0c0d" fillRule="evenodd" />
      <path d={rr(0, 404, 720, 14, 4)} fill="#15191b" />
      <rect x="344" y="408" width="32" height="4" rx="2" fill="rgba(245,245,245,0.35)" />
      <path d="M6 1 H714" stroke="rgba(255,255,255,0.25)" />
      {portal ? <Glass id={id} win={g.win} /> : <TvScreen id={id} />}
      {!portal ? <path d={winPath(g.win)} fill={`url(#${id}-glare)`} /> : null}
    </>
  );
}

function Laptop({ id, portal }) {
  const g = GEOMETRY.laptop;
  return (
    <>
      <ellipse cx="360" cy="372" rx="330" ry="12" fill="#000" opacity="0.6" filter={`url(#${id}-shadow)`} />
      <path d={`${rr(110, 0, 500, 334, 16)} ${winPath(g.win)}`} fill={`url(#${id}-alu)`} fillRule="evenodd" />
      <path d={`${rr(116, 6, 488, 322, 12)} ${winPath(g.win)}`} fill="#040505" fillRule="evenodd" />
      <circle cx="360" cy="13" r="2.5" fill="#1b2a3a" />
      <path d="M18 334 H702 L686 358 Q680 366 668 366 H52 Q40 366 34 358 Z" fill={`url(#${id}-aluH)`} />
      <path d="M18 334 H702" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
      <path d={rr(310, 334, 100, 8, 4)} fill="#1c2124" />
      {portal ? <Glass id={id} win={g.win} /> : <LaptopScreen id={id} />}
      {!portal ? <path d={winPath(g.win)} fill={`url(#${id}-glare)`} /> : null}
    </>
  );
}

/** Micrófono de condensador de estudio con araña (shock mount) y brazo. */
function Mic({ id }) {
  const mesh = [];
  for (let y = 44; y <= 168; y += 9) {
    for (let x = 98 + ((y / 9) % 2) * 4.5; x <= 202; x += 9) mesh.push(<circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" fill="#050707" />);
  }
  return (
    <>
      <defs>
        <clipPath id={`${id}-grille`}><path d={rr(92, 26, 116, 156, 58)} /></clipPath>
        <radialGradient id={`${id}-shine`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#8e9a9e" />
          <stop offset="0.5" stopColor="#3a4246" />
          <stop offset="1" stopColor="#15191b" />
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="528" rx="110" ry="10" fill="#000" opacity="0.55" filter={`url(#${id}-shadow)`} />
      {/* Pie y brazo */}
      <path d={rr(90, 508, 120, 16, 8)} fill={`url(#${id}-aluH)`} />
      <path d={rr(143, 330, 14, 182, 6)} fill={`url(#${id}-aluH)`} />
      {/* Araña elástica */}
      <ellipse cx="150" cy="300" rx="92" ry="22" fill="none" stroke="#2c3337" strokeWidth="9" />
      <path d="M70 296 L104 250 M230 296 L196 250 M84 312 L112 340 M216 312 L188 340" stroke="#7DE2D2" strokeWidth="1.6" opacity="0.7" />
      <ellipse cx="150" cy="300" rx="92" ry="22" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
      {/* Cuerpo */}
      <path d={rr(98, 170, 104, 170, 22)} fill={`url(#${id}-metal)`} />
      <path d={rr(94, 226, 112, 16, 4)} fill="#7DE2D2" opacity="0.85" />
      <path d="M112 178 V330" stroke="rgba(255,255,255,0.25)" strokeWidth="3" strokeLinecap="round" />
      <text x="150" y="282" textAnchor="middle" fill="rgba(245,245,245,0.6)" fontFamily={FONT} fontSize="9" letterSpacing="2">UNBRANDED</text>
      {/* Rejilla */}
      <path d={rr(92, 26, 116, 156, 58)} fill={`url(#${id}-shine)`} />
      <g clipPath={`url(#${id}-grille)`}>{mesh}</g>
      <path d={rr(92, 26, 116, 156, 58)} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
      <path d="M92 104 H208" stroke="#1b2023" strokeWidth="6" />
      <path d="M110 52 C118 40 132 34 146 32" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="4" strokeLinecap="round" />
    </>
  );
}

/** Foco de estudio (fresnel) colgado de un truss, con viseras. */
function Spotlight({ id }) {
  const g = GEOMETRY.spotlight.win;
  return (
    <>
      <defs>
        <radialGradient id={`${id}-lamp`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#e9fffb" />
          <stop offset="0.8" stopColor="#7DE2D2" />
          <stop offset="1" stopColor="#2a7a70" />
        </radialGradient>
        <radialGradient id={`${id}-off`} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#3b4a4c" />
          <stop offset="1" stopColor="#0b1011" />
        </radialGradient>
      </defs>
      {/* Truss y abrazadera */}
      <path d={rr(0, 0, 360, 16, 8)} fill={`url(#${id}-aluH)`} />
      <path d="M40 16 L60 0 M100 16 L120 0 M160 16 L180 0 M220 16 L240 0 M280 16 L300 0" stroke="rgba(0,0,0,0.35)" strokeWidth="3" />
      <path d={rr(166, 14, 28, 34, 6)} fill="#1b2023" />
      {/* Horquilla */}
      <path d="M62 226 V70 H298 V226" fill="none" stroke="#2b3236" strokeWidth="14" strokeLinejoin="round" />
      <circle cx="62" cy="214" r="14" fill="#1b2023" stroke="#3b4347" strokeWidth="3" />
      <circle cx="298" cy="214" r="14" fill="#1b2023" stroke="#3b4347" strokeWidth="3" />
      {/* Cuerpo */}
      <path d={rr(84, 120, 192, 210, 34)} fill={`url(#${id}-body)`} />
      {[136, 150, 164].map((y) => <path key={y} d={`M110 ${y} H250`} stroke="#0a0c0d" strokeWidth="5" strokeLinecap="round" />)}
      {/* Viseras (barn doors) */}
      <path d="M102 132 L258 132 L232 104 L128 104 Z" fill="#14181a" />
      <path d="M102 320 L258 320 L238 352 L122 352 Z" fill="#14181a" />
      <path d="M86 150 L86 300 L58 320 L58 130 Z" fill="#111416" />
      <path d="M274 150 L274 300 L302 320 L302 130 Z" fill="#111416" />
      {/* Aro y lente fresnel */}
      <circle cx={g.cx} cy={g.cy} r="90" fill={`url(#${id}-metal)`} />
      <circle cx={g.cx} cy={g.cy} r="78" fill="#0a0d0e" />
      <circle cx={g.cx} cy={g.cy} r={g.r} fill={`url(#${id}-off)`} />
      <circle className="dev__lamp" cx={g.cx} cy={g.cy} r={g.r} fill={`url(#${id}-lamp)`} />
      {[22, 38, 54].map((r) => <circle key={r} cx={g.cx} cy={g.cy} r={r} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />)}
      <path d={`M${g.cx - 44} ${g.cy - 36} A58 58 0 0 1 ${g.cx - 8} ${g.cy - 56}`} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="4" strokeLinecap="round" />
    </>
  );
}

const DEVICES = { monitor: Monitor, cinema: Cinema, phone: Phone, tv: Tv, laptop: Laptop, mic: Mic, spotlight: Spotlight };

/**
 * Interfaz de red social alrededor del video horizontal que se ve en el
 * celular: encabezado de la publicación arriba, acciones y texto abajo.
 * (Estilo genérico de feed; sin logotipos de terceros.)
 */
function FeedChrome() {
  const ink = "#F5F5F5";
  const muted = "#8fa3a2";
  return (
    <g fontFamily={FONT}>
      {/* Barra de estado */}
      <text x="40" y="44" fill={ink} fontSize="13" fontWeight="600">9:41</text>
      <path d="M226 40h3v4h-3zM231 37h3v7h-3zM236 34h3v10h-3z" fill={ink} />
      <path d={rr(246, 34, 22, 11, 3)} fill="none" stroke={ink} strokeWidth="1.3" />
      <path d={rr(248, 36, 15, 7, 1.5)} fill={ink} />
      {/* Barra de la app */}
      <path d="M30 80 l8 -8 M30 80 l8 8" stroke={ink} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <text x="150" y="85" textAnchor="middle" fill={ink} fontSize="14" fontWeight="700">Publicaciones</text>
      <line x1="14" y1="104" x2="286" y2="104" stroke="rgba(255,255,255,0.08)" />
      {/* Encabezado de la publicación */}
      <circle cx="40" cy="140" r="17" fill="url(#ig-ring)" />
      <circle cx="40" cy="140" r="14" fill="#07090b" />
      <text x="40" y="146" textAnchor="middle" fill={MINT} fontFamily={SERIF} fontSize="16">U</text>
      <text x="66" y="136" fill={ink} fontSize="11.5" fontWeight="700">unbranded.media</text>
      <text x="66" y="152" fill={muted} fontSize="9.5">Patrocinado · Costa Rica</text>
      <circle cx="252" cy="140" r="2" fill={ink} /><circle cx="260" cy="140" r="2" fill={ink} /><circle cx="268" cy="140" r="2" fill={ink} />
      <path d={rr(196, 172, 76, 22, 6)} fill="#1c3335" />
      <text x="234" y="187" textAnchor="middle" fill={ink} fontSize="9.5" fontWeight="600">Más info</text>
      {/* Acciones */}
      <path d="M40 392c-9-6-12-11-9-15c2-3 7-3 9 1c2-4 7-4 9-1c3 4 0 9-9 15z" fill="#ff5a7a" />
      <path d="M68 380a9 9 0 1 1 3 12l-6 2l2-5a9 9 0 0 1 1-9z" fill="none" stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M92 378l20 7l-20 7l4-7z" fill="none" stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M254 376h14v20l-7-5l-7 5z" fill="none" stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
      {[138, 146, 154].map((x, i) => <circle key={x} cx={x} cy="386" r="2.4" fill={i === 0 ? MINT : "#4b5f60"} />)}
      <text x="30" y="420" fill={ink} fontSize="11" fontWeight="700">Les gusta a tumarca y 1.248 personas más</text>
      <text x="30" y="440" fill={ink} fontSize="10.5"><tspan fontWeight="700">unbranded.media</tspan> Tu marca tiene voz.</text>
      <text x="30" y="456" fill={ink} fontSize="10.5">Estrategia, producción y pauta que vende ✦</text>
      <text x="30" y="476" fill={muted} fontSize="10">Ver los 86 comentarios</text>
      <text x="30" y="494" fill={muted} fontSize="9">Hace 2 horas</text>
      {/* Navegación inferior */}
      <line x1="14" y1="532" x2="286" y2="532" stroke="rgba(255,255,255,0.08)" />
      <path d="M42 566v-12l10-8l10 8v12z" fill={ink} />
      <circle cx="98" cy="557" r="7" fill="none" stroke={ink} strokeWidth="1.8" /><path d="M103 562l5 5" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
      <path d={rr(139, 548, 22, 20, 6)} fill="none" stroke={ink} strokeWidth="1.8" /><path d="M150 553v10M145 558h10" stroke={ink} strokeWidth="1.8" />
      <path d={rr(191, 548, 20, 20, 5)} fill="none" stroke={ink} strokeWidth="1.8" /><path d="M198 553v10l7-5z" fill={ink} />
      <circle cx="250" cy="558" r="10" fill="url(#ig-ring)" />
    </g>
  );
}

/** Solo la superficie de la pantalla (va DEBAJO de la sección en el zoom). */
function ScreenOnly({ id, name }) {
  const win = GEOMETRY[name].win;
  return (
    <>
      <defs>
        <linearGradient id="ig-ring" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#f2c94c" />
          <stop offset="0.5" stopColor="#ff5a7a" />
          <stop offset="1" stopColor="#7DE2D2" />
        </linearGradient>
      </defs>
      <path d={winPath(win)} fill={name === "phone" ? "#07090b" : `url(#${id}-scr)`} />
      {name === "phone" ? <FeedChrome /> : <path d={winPath(win)} fill="rgba(0,0,0,0.35)" />}
    </>
  );
}

export default function Device({ name = "monitor", mode = "display", className = "", title }) {
  const g = GEOMETRY[name] || GEOMETRY.monitor;
  const Comp = mode === "screen" ? (props) => <ScreenOnly {...props} name={name} /> : DEVICES[name] || Monitor;
  const id = `dev-${name}-${mode}`;
  const [w, h] = g.vb;
  return (
    <svg
      className={`device device--${name} ${className}`}
      viewBox={`0 0 ${w} ${h}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : "true"}
      aria-label={title}
      data-device={name}
      overflow="visible"
    >
      <Defs id={id} />
      <Comp id={id} portal={mode === "portal"} />
    </svg>
  );
}
