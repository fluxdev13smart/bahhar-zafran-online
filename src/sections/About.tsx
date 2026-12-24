import Picture from "@/components/Picture";
import type { Copy } from "@/content";

const About = ({ t }: { t: Copy }) => (
  <section id="about" className="about">
    <div className="about__frame"><Picture name="instore" alt={t.about.alt} sizes="100vw" className="about__photo" /></div>
    <div className="wrap about__text">
      <h2 data-reveal>{t.about.title}</h2>
      <div>
        {t.about.body.map((p) => <p key={p} data-reveal>{p}</p>)}
      </div>
    </div>
  </section>
);

export default About;
