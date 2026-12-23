import type { Copy } from "@/content";

const Faq = ({ t }: { t: Copy }) => (
  <section id="faq" className="section section--tight">
    <div className="wrap faq">
      <h2>{t.faq.title}</h2>
      <div>
        {t.faq.items.map(([q, a]) => (
          <details key={q} className="glass">
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Faq;
