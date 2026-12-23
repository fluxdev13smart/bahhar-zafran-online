import { Bike } from "lucide-react";
import { Button } from "@/components/ui/button";
import OpenStatus from "@/components/OpenStatus";
import Picture from "@/components/Picture";
import DirectionsButton from "@/components/DirectionsButton";
import { copy, shop, type Lang } from "@/content";

const Hero = ({ lang, ready }: { lang: Lang; ready: boolean }) => {
  const t = copy[lang];
  return (
    <section id="home" className={`hero ${ready ? "is-ready" : ""}`}>
      <div className="wrap hero__grid">
        <div>
          <OpenStatus t={t} />
          <h1 className="hero__title">
            <span>{t.hero.title}</span>
            <span className="hero__other" lang={lang === "en" ? "ar" : "en"} dir={lang === "en" ? "rtl" : "ltr"}>{t.hero.other}</span>
          </h1>
          <p className="hero__line">{t.hero.line}</p>
          <p className="hero__body">{t.hero.body}</p>
          <div className="hero__actions">
            <Button asChild className="btn-saffron"><a href="#order">{t.hero.order}</a></Button>
            <DirectionsButton label={t.hero.directions} />
          </div>
          <a className="hero__delivery" href={`tel:${shop.phones[0].tel}`}>
            <Bike aria-hidden="true" />
            <span>{t.hero.delivery}</span>
            <bdi dir="ltr">{shop.phones[0].display}</bdi>
          </a>
        </div>
        <figure className="hero__photo">
          <Picture name="exterior" alt={t.hero.alt} sizes="(min-width: 1024px) 640px, 100vw" eager />
        </figure>
      </div>
      <div className="awning" aria-hidden="true" />
    </section>
  );
};

export default Hero;
