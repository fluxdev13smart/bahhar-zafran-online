import Awning from "@/components/Awning";
import { shop, type Copy } from "@/content";

const Footer = ({ t }: { t: Copy }) => (
  <footer className="footer">
    <Awning />
    <p className="footer__giant" lang="ar" dir="rtl" data-reveal>بحر الزعفران</p>
    <div className="wrap footer__inner">
      <div>
        <p className="footer__name">{t.hero.title}</p>
        <p>{t.footer.line}</p>
      </div>
      <ul>
        {shop.phones.map((p) => (
          <li key={p.tel}><a href={`tel:${p.tel}`}><bdi dir="ltr">{p.display}</bdi></a></li>
        ))}
        <li><a href={t.otherLang.href}>{t.otherLang.label}</a></li>
      </ul>
    </div>
    <p className="wrap footer__legal">© {new Date().getFullYear()} {shop.name}. {t.footer.rights}</p>
  </footer>
);

export default Footer;
