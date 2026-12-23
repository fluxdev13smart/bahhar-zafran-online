import Picture from "@/components/Picture";
import type { Copy } from "@/content";

const About = ({ t }: { t: Copy }) => (
  <section id="about" className="section about">
    <Picture name="instore" alt={t.about.alt} sizes="100vw" className="about__bg" />
    <div className="wrap">
      <div className="about__panel glass" data-reveal>
        <h2>{t.about.title}</h2>
        {t.about.body.map((p) => <p key={p}>{p}</p>)}
      </div>
    </div>
  </section>
);

export default About;
