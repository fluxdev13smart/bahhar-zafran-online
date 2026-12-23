import { Button } from "@/components/ui/button";
import OpenStatus from "@/components/OpenStatus";
import Picture from "@/components/Picture";
import DirectionsButton from "@/components/DirectionsButton";
import { copy, pantry, type Lang } from "@/content";

const Hero = ({ lang, ready }: { lang: Lang; ready: boolean }) => {
  const t = copy[lang];
  return (
    <section id="home" className={`hero ${ready ? "is-ready" : ""}`}>
      <div className="hero__bg">
        <Picture name="exterior" alt={t.hero.alt} sizes="100vw" eager />
      </div>
      <div className="wrap hero__content">
        <div className="hero__panel glass">
          <OpenStatus t={t} />
          <h1 className="hero__title">
            <span>{t.hero.title}</span>
            <span className="hero__other" lang={lang === "en" ? "ar" : "en"} dir={lang === "en" ? "rtl" : "ltr"}>{t.hero.other}</span>
          </h1>
          <p className="hero__line">{t.hero.line}</p>
          <p className="hero__body">{t.hero.body}</p>
          <div className="hero__actions">
            <Button asChild className="btn-glow"><a href="#order">{t.hero.order}</a></Button>
            <DirectionsButton label={t.hero.directions} />
          </div>
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...pantry, ...pantry, ...pantry, ...pantry].map((p, i) => <span key={i}>{p[lang]}</span>)}
        </div>
      </div>
    </section>
  );
};

export default Hero;
