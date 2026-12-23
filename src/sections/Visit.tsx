import { useEffect, useState } from "react";
import { Clock, Copy as CopyIcon, MapPin, Phone, Check } from "lucide-react";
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
    <section id="contact" className="section">
      <div className="wrap">
        <header className="section__head">
          <h2 id="location">{t.visit.title}</h2>
        </header>
        <div className="visit">
          <div>
            <p className="visit__fact"><MapPin aria-hidden="true" /><span>{t.visit.address}</span></p>
            <p className="visit__fact"><Clock aria-hidden="true" /><span>{t.visit.hours}</span></p>
            <h3>{t.visit.phones}</h3>
            <ul className="phones">
              {shop.phones.map((p) => (
                <li key={p.tel}>
                  <span>
                    <bdi dir="ltr">{p.display}</bdi>
                    {p.delivery && <small>{t.visit.deliveryLine}</small>}
                  </span>
                  <span className="phones__actions">
                    <Button variant="ghost" size="icon" className="icon-btn" aria-label={`${t.visit.copy} ${p.display}`} onClick={() => copyNumber(p.display)}>
                      {copied === p.display ? <Check /> : <CopyIcon />}
                    </Button>
                    {p.whatsapp && <WhatsAppButton number={p.whatsapp} label={`WhatsApp ${p.display}`} />}
                    <Button asChild className="rounded-full">
                      <a href={`tel:${p.tel}`} aria-label={`${t.visit.call} ${p.display}`}><Phone />{t.visit.call}</a>
                    </Button>
                  </span>
                </li>
              ))}
            </ul>
            <p className="sr-only" role="status">{copied && t.visit.copied}</p>
            <DirectionsButton label={t.visit.directions} />
          </div>
          <iframe title={t.visit.map} src={shop.mapEmbed} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
};

export default Visit;
