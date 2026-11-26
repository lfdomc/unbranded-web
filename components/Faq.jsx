import { site, bgAttrs } from "@/lib/site";
import LightFlood from "./LightFlood";
import "./Faq.css";

const fq = site.faq;

export default function Faq() {
  return (
    <section id={fq.id} className="faq section theme-light is-lit" {...bgAttrs(fq)}>
      <LightFlood side="left" />
      <div className="faq__grid">
        <h2 className="section__title display">{fq.title}</h2>
        <div className="faq__list">
          {fq.items.map((f) => (
            <details className="faq__item" key={f.q}>
              <summary>
                <h3 className="faq__q display">{f.q}</h3>
                <span className="faq__icon" aria-hidden />
              </summary>
              <p className="faq__a">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
