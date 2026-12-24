import Picture from "@/components/Picture";
import Awning from "@/components/Awning";
import type { Copy } from "@/content";

const Mill = ({ t }: { t: Copy }) => (
  <section id="services" className="mill">
    <div className="mill__photo"><Picture name="spices" alt="" sizes="100vw" /></div>
    <header className="wrap mill__head">
      <h2 data-reveal>{t.mill.title}</h2>
      <p data-reveal>{t.mill.lead}</p>
    </header>
    {/* A real sequence: each step sits further along and further down. */}
    <ol className="wrap steps">
      {t.mill.steps.map(([title, body]) => (
        <li key={title} data-reveal>
          <h3>{title}</h3>
          <p>{body}</p>
        </li>
      ))}
    </ol>
    <Awning />
    <dl className="services">
      <div className="wrap">
        {t.mill.services.map(([title, body]) => (
          <div key={title} data-reveal>
            <dt>{title}</dt>
            <dd>{body}</dd>
          </div>
        ))}
      </div>
    </dl>
  </section>
);

export default Mill;
