import { useEffect, useState } from "react";
import { MapPin, Phone } from "lucide-react";
import { shop, type Copy } from "@/content";
import { WhatsAppGlyph } from "./WhatsAppButton";

/** Thumb-reach shortcuts on phones. */
const ActionBar = ({ t }: { t: Copy }) => {
  // Stays out of the way until the hero's own buttons have scrolled off.
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const update = () => setShown(window.scrollY > 320);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
  <nav className={`action-bar ${shown ? "is-shown" : ""}`} aria-label={t.nav.contact}>
    <a href={`tel:${shop.phones[0].tel}`}><Phone />{t.nav.call}</a>
    <a href={`https://wa.me/${shop.whatsapp}`} target="_blank" rel="noopener noreferrer" className="action-bar__wa">
      <WhatsAppGlyph />{t.whatsappAria}
    </a>
    <a href={shop.directions} target="_blank" rel="noopener noreferrer"><MapPin />{t.nav.directions}</a>
  </nav>
  );
};

export default ActionBar;
