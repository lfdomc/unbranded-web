import "./Illustration.css";

/**
 * Objetos del oficio dibujados como esculturas de línea (originales).
 * s = trazo principal · a = trazo de acento · f = relleno de acento.
 * Todos los trazos usan pathLength=1 para poder "dibujarse" con stroke-dashoffset.
 */
const S = (props) => <path className="ill__s" pathLength="1" {...props} />;
const A = (props) => <path className="ill__a" pathLength="1" {...props} />;

/** Círculo como path (para poder dibujarlo con stroke-dashoffset). */
function circ(cx, cy, r) {
  return `M${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy}`;
}
/** Estrías radiales (moleteado del anillo de enfoque). */
function radial(cx, cy, r1, r2, n) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    d += `M${(cx + c * r1).toFixed(1)} ${(cy + s * r1).toFixed(1)}L${(cx + c * r2).toFixed(1)} ${(cy + s * r2).toFixed(1)}`;
  }
  return d;
}
/** Textura de líneas cortas (cuero de la empuñadura). */
function ticks(x1, x2, y1, y2, step) {
  let d = "";
  for (let y = y1; y <= y2; y += step) {
    for (let x = x1 + ((y / step) % 2) * 6; x < x2 - 8; x += 12) d += `M${x} ${y}h6`;
  }
  return d;
}

const OBJECTS = {
  pen: (
    <>
      <S d="M200 64 C236 120 258 178 246 226 L200 318 L154 226 C142 178 164 120 200 64 Z" />
      <S d="M200 202 V318" />
      <S d="M200 178 a12 12 0 1 1 -0.1 0 Z" />
      <S d="M176 112 H224" />
      <A d="M40 300 C110 200 290 400 360 280" />
      <S d="M40 300 L96 226 M360 280 L318 352" />
      <S d="M32 292 h16 v16 h-16 Z M352 272 h16 v16 h-16 Z" />
      <circle className="ill__f" cx="96" cy="226" r="6" />
      <circle className="ill__f" cx="318" cy="352" r="6" />
    </>
  ),
  camera: (
    <>
      {/* Cuerpo DSLR profesional, vista frontal */}
      <S d="M58 150 H342 a22 22 0 0 1 22 22 V292 a22 22 0 0 1 -22 22 H58 a22 22 0 0 1 -22 -22 V172 a22 22 0 0 1 22 -22 Z" />
      {/* Empuñadura con textura */}
      <S d="M36 176 C36 160 48 150 66 150 H92 V314 H66 C48 314 36 304 36 288 Z" />
      <S d={ticks(40, 88, 172, 300, 9)} />
      {/* Pentaprisma, zapata y marca */}
      <S d="M146 150 L164 104 H236 L254 150" />
      <S d="M176 104 V92 H224 V104 M170 92 H230" />
      <S d="M184 132 H216" />
      {/* Diales y obturador */}
      <S d="M62 150 V138 H104 V150 M66 138 V130 H100 V138" />
      <A d="M74 130 a9 4 0 1 0 18 0 a9 4 0 1 0 -18 0" />
      <S d="M296 150 V136 H340 V150 M300 136 v-6 h36 v6" />
      {/* Ojal de correa, lámpara AF y botón de liberación */}
      <S d="M364 196 h10 v24 h-10 M36 196 h-10 v24 h10" />
      <S d={circ(110, 182, 8)} />
      <S d={circ(286, 286, 7)} />
      {/* Montura y lente */}
      <S d={circ(200, 228, 96)} />
      <S d={circ(200, 228, 88)} />
      <S d={radial(200, 228, 76, 87, 72)} />
      <S d={circ(200, 228, 74)} />
      <S d={circ(200, 228, 62)} />
      <A d={circ(200, 228, 58)} />
      {/* Diafragma de 6 láminas */}
      <S d="M200 192 L231 210 L231 246 L200 264 L169 246 L169 210 Z" />
      <S d="M200 192 L215 238 M231 210 L185 222 M231 246 L200 210 M200 264 L185 218 M169 246 L215 234 M169 210 L200 246" />
      {/* Reflejos del cristal */}
      <A d="M160 200 C170 182 188 174 206 174" />
      <S d="M236 266 C228 274 218 280 206 282" />
      <circle className="ill__f" cx="200" cy="140" r="4" />
      <circle className="ill__f" cx="322" cy="168" r="6" />
    </>
  ),
  phone: (
    <>
      <S d="M156 40 H244 a28 28 0 0 1 28 28 V332 a28 28 0 0 1 -28 28 H156 a28 28 0 0 1 -28 -28 V68 a28 28 0 0 1 28 -28 Z" />
      <S d="M182 62 H218" />
      <S d="M142 100 h34 v34 h-34 Z M183 100 h34 v34 h-34 Z M224 100 h34 v34 h-34 Z M142 141 h34 v34 h-34 Z M183 141 h34 v34 h-34 Z M224 141 h34 v34 h-34 Z" />
      <A d="M200 296 C160 270 150 246 166 232 C178 222 194 228 200 240 C206 228 222 222 234 232 C250 246 240 270 200 296 Z" />
      <S d="M298 110 H362 a12 12 0 0 1 12 12 V160 a12 12 0 0 1 -12 12 H318 L300 190 V172 H298 a12 12 0 0 1 -12 -12 V122 a12 12 0 0 1 12 -12 Z" />
      <A d="M306 134 H354 M306 150 H338" />
      <path className="ill__f" d="M191 154 L191 168 L203 161 Z" />
    </>
  ),
  megaphone: (
    <>
      <S d="M96 168 L262 96 V304 L96 232 Z" />
      <S d="M262 96 C286 120 286 280 262 304" />
      <S d="M64 172 a8 8 0 0 1 8 -8 H96 V236 H72 a8 8 0 0 1 -8 -8 Z" />
      <S d="M150 244 L136 316 H172 L182 256" />
      <A d="M310 150 C330 180 330 220 310 250" />
      <A d="M338 118 C372 164 372 236 338 282" />
      <S d="M120 186 L240 136" />
      {/* Punto de salida del sonido: el cierre del sitio nace aquí */}
      <circle className="ill__mouth" cx="292" cy="200" r="1" fill="none" />
    </>
  ),
  chart: (
    <>
      <S d="M70 60 V330 H350" />
      <S d="M100 330 V262 h28 V330 M160 330 V222 h28 V330 M220 330 V244 h28 V330 M280 330 V164 h28 V330" />
      <A d="M96 236 L156 188 L216 212 L300 112" />
      <A d="M274 110 L302 110 L300 138" />
      <S d="M300 214 V286 L316 270 L330 298 L344 292 L330 264 H352 Z" />
      <circle className="ill__f" cx="156" cy="188" r="7" />
      <circle className="ill__f" cx="216" cy="212" r="7" />
    </>
  ),
  bubble: (
    <>
      <S d="M80 80 H320 a30 30 0 0 1 30 30 V230 a30 30 0 0 1 -30 30 H190 L130 314 V260 H80 a30 30 0 0 1 -30 -30 V110 a30 30 0 0 1 30 -30 Z" />
      <S d="M100 132 H300 M100 168 H270 M100 204 H210" />
      <A d="M282 228 C258 212 252 196 262 188 C270 182 280 186 282 194 C284 186 294 182 302 188 C312 196 306 212 282 228 Z" />
      <A d="M206 350 l10 -22 l10 22 l-24 -14 h28 Z" />
      <A d="M250 350 l10 -22 l10 22 l-24 -14 h28 Z" />
    </>
  ),
  calendar: (
    <>
      <S d="M88 86 H312 a18 18 0 0 1 18 18 V312 a18 18 0 0 1 -18 18 H88 a18 18 0 0 1 -18 -18 V104 a18 18 0 0 1 18 -18 Z" />
      <S d="M70 136 H330 M130 64 V106 M270 64 V106" />
      <S d="M92 156 h40 v40 h-40 Z M150 156 h40 v40 h-40 Z M208 156 h40 v40 h-40 Z M266 156 h40 v40 h-40 Z M92 212 h40 v40 h-40 Z M150 212 h40 v40 h-40 Z M208 212 h40 v40 h-40 Z M266 212 h40 v40 h-40 Z M92 268 h40 v40 h-40 Z M150 268 h40 v40 h-40 Z M208 268 h40 v40 h-40 Z" />
      <A d="M100 176 l9 9 l15 -18 M216 232 l9 9 l15 -18 M158 288 l9 9 l15 -18" />
      <path className="ill__f" d="M281 276 L281 300 L301 288 Z" />
    </>
  ),
  clapper: (
    <>
      <S d="M70 168 H330 V330 H70 Z" />
      <S d="M66 150 L318 92 L328 132 L76 190 Z" />
      <A d="M112 140 L132 180 M162 128 L182 168 M212 117 L232 157 M262 105 L282 145" />
      <S d="M70 168 L66 150" />
      <S d="M100 220 H300 M100 258 H240 M100 296 H200" />
      <circle className="ill__f" cx="290" cy="290" r="12" />
    </>
  ),
  cocktail: (
    <>
      <S d="M112 106 H288 L200 214 Z" />
      <S d="M200 214 V318 M148 322 H252" />
      <A d="M168 92 L222 176" />
      <A d="M180 138 a14 14 0 1 1 -0.1 0 Z" />
      <A d="M282 84 a26 26 0 1 1 -0.1 0 Z M282 84 V136 M256 110 H308" />
      <S d="M70 60 l8 16 M330 50 l-8 18 M340 170 l-18 4 M60 180 l18 2" />
    </>
  ),
  bottle: (
    <>
      <S d="M182 54 H218 V108 C218 130 250 140 250 172 V326 a14 14 0 0 1 -14 14 H164 a14 14 0 0 1 -14 -14 V172 C150 140 182 130 182 108 Z" />
      <S d="M178 70 H222" />
      <A d="M158 214 H242 V284 H158 Z" />
      <S d="M174 236 H226 M174 260 H210" />
      <S d="M40 344 H360" />
      <A d="M276 250 L326 250 L346 270 L326 290 L276 290 Z" />
      <circle className="ill__f" cx="290" cy="270" r="5" />
    </>
  ),
};

export const ILLUSTRATIONS = Object.keys(OBJECTS);

/** Punto focal (fracción del lienzo) desde donde nacen las transiciones. */
const FOCUS = { camera: [0.5, 0.57], phone: [0.5, 0.45], megaphone: [0.62, 0.5], chart: [0.5, 0.6], pen: [0.5, 0.48] };

export default function Illustration({ name = "pen", className = "", title }) {
  const content = OBJECTS[name] || OBJECTS.pen;
  const [fx, fy] = FOCUS[name] || [0.5, 0.5];
  return (
    <svg
      className={`ill ill--${name} ${className}`}
      viewBox="0 0 400 400"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : "true"}
      aria-label={title}
      data-ill={name}
      data-focus-x={fx}
      data-focus-y={fy}
    >
      {content}
    </svg>
  );
}
