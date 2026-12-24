import { useEffect, useState } from "react";
import { Copy as CopyIcon, Phone, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppButton from "@/components/WhatsAppButton";
import DirectionsButton from "@/components/DirectionsButton";
import { shop, type Copy } from "@/content";

const Visit = ({ t }: { t: Copy }) => {
  const [copied, setCopied] = useState("");

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(""), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyNumber = async (number: string) => {
    try {
      await navigator.clipboard.writeText(number);
      setCopied(number);
    } catch { /* clipboard blocked: the number is still on screen */ }
  };

  return (
    <section id="contact" className="visit">
      <div className="wrap">
        <h2 id="location" data-reveal>{t.visit.title}</h2>
        <p className="visit__where" data-reveal>{t.visit.address}. {t.visit.hours}.</p>
      </div>
      <iframe title={t.visit.map} src={shop.mapEmbed} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
      <div className="wrap visit__contact">
        <div>
          <h3>{t.visit.phones}</h3>
          <DirectionsButton label={t.visit.directions} />
        </div>
        <ul className="phones">
          {shop.phones.map((p) => (
            <li key={p.tel} data-reveal>
              <a className="phones__number" href={`tel:${p.tel}`} aria-label={`${t.visit.call} ${p.display}`}><bdi dir="ltr">{p.display}</bdi></a>
              <span className="phones__actions">
                <Button variant="ghost" size="icon" className="icon-btn" aria-label={`${t.visit.copy} ${p.display}`} onClick={() => copyNumber(p.display)}>
                  {copied === p.display ? <Check /> : <CopyIcon />}
                </Button>
                {p.whatsapp && <WhatsAppButton number={p.whatsapp} label={`WhatsApp ${p.display}`} />}
                <Button asChild variant="ghost" size="icon" className="icon-btn">
                  <a href={`tel:${p.tel}`} aria-label={`${t.visit.call} ${p.display}`}><Phone /></a>
                </Button>
              </span>
            </li>
          ))}
        </ul>
        <p className="sr-only" role="status">{copied && t.visit.copied}</p>
      </div>
    </section>
  );
};

export default Visit;
