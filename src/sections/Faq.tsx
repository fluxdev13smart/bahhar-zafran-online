import type { Copy } from "@/content";

const Faq = ({ t }: { t: Copy }) => (
  <section id="faq" className="faq-section">
    <div className="wrap faq">
      <h2 data-reveal>{t.faq.title}</h2>
      <div>
        {t.faq.items.map(([q, a]) => (
          <details key={q} data-reveal>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Faq;
