import Object3D, { SERVICE_OBJECTS } from "./Objects3D";
import "./Floaters.css";

/**
 * Objetos con volumen que acompañan al aparato de cada servicio en el
 * parallax móvil. Tres por servicio, en los bordes de la imagen, a distintas
 * profundidades (velocidad data-speed, giro data-rot).
 */
// [left %, top %, velocidad, giro, profundidad, tamaño px]
const SLOTS = [
  [-4, 2, 2.0, 18, "near", 96],
  [76, 34, 0.8, -22, "far", 80],
  [-2, 66, 1.4, -12, "mid", 88],
];

export default function Floaters({ device, seed = 0 }) {
  const names = SERVICE_OBJECTS[device] || [];
  const mirror = seed % 2 === 1;
  return (
    <div className="floaters" aria-hidden="true">
      {names.map((name, i) => {
        const [left, top, speed, rot, depth, size] = SLOTS[i];
        const x = mirror ? 100 - left - 22 : left;
        return (
          <span
            key={name}
            className={`floater floater--${depth}`}
            data-speed={speed}
            data-rot={mirror ? -rot : rot}
            style={{ left: `${x}%`, top: `${top}%`, width: size, height: size }}
          >
            <Object3D name={name} />
          </span>
        );
      })}
    </div>
  );
}
