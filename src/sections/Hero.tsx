import OpenStatus from "@/components/OpenStatus";
import Picture from "@/components/Picture";
import Awning from "@/components/Awning";
import { Button } from "@/components/ui/button";
import { copy, shop, type Lang } from "@/content";

const Hero = ({ lang, ready }: { lang: Lang; ready: boolean }) => {
  const t = copy[lang];
  return (
    <section id="home" className={`hero ${ready ? "is-ready" : ""}`}>
      <div className="hero__photo">
        <Picture name="exterior" alt={t.hero.alt} sizes="100vw" eager />
      </div>
      <Awning />
      <div className="hero__text">
        <h1 className="hero__title">{t.hero.title}</h1>
        <div className="hero__row">
          <p className="hero__line">{t.hero.line}</p>
          <div>
            <Button asChild className="btn">
              <a href={shop.directions} target="_blank" rel="noopener noreferrer">{t.hero.directions}</a>
            </Button>
            <OpenStatus t={t} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
