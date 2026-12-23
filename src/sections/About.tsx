import Picture from "@/components/Picture";
import type { Copy } from "@/content";

const About = ({ t }: { t: Copy }) => (
  <section id="about" className="section section--saffron">
    <div className="wrap about">
      <Picture name="instore" alt={t.about.alt} sizes="(min-width: 900px) 620px, 100vw" />
      <div>
        <h2>{t.about.title}</h2>
        {t.about.body.map((p) => <p key={p}>{p}</p>)}
      </div>
    </div>
  </section>
);

export default About;
