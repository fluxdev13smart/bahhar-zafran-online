import type { Copy } from "@/content";

const Mill = ({ t }: { t: Copy }) => (
  <section id="services" className="section">
    <div className="wrap">
      <header className="section__head">
        <h2>{t.mill.title}</h2>
        <p>{t.mill.lead}</p>
      </header>
      <ol className="steps">
        {t.mill.steps.map(([title, body]) => (
          <li key={title} className="glass" data-reveal>
            <h3>{title}</h3>
            <p>{body}</p>
          </li>
        ))}
      </ol>
      <dl className="services">
        {t.mill.services.map(([title, body]) => (
          <div key={title} className="glass" data-reveal>
            <dt>{title}</dt>
            <dd>{body}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Mill;
