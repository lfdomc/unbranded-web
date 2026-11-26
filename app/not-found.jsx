import Link from "next/link";

export const metadata = { title: "Página no encontrada", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="notfound">
      <p className="notfound__code" aria-hidden>404</p>
      <h1 className="display">Esta pieza no está en la colección.</h1>
      <Link className="btn btn--ghost" href="/">Volver al inicio</Link>
    </section>
  );
}
