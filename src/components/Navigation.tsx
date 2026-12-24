import { useEffect, useMemo, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import NavLinks from "@/components/NavLinks";
import { Button } from "@/components/ui/button";
import { shop, type Copy } from "@/content";

const ids = ["home", "products", "services", "about", "contact"] as const;

const Navigation = ({ t }: { t: Copy }) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  // While a click is scrolling the page, ignore the sections it passes, so the pill doesn't hop.
  const holdUntil = useRef(0);
  const pick = (id: string) => {
    holdUntil.current = Date.now() + 2000;
    setActive(id);
  };
  const links = useMemo(() => ids.slice(1).map((id) => ({ id, label: t.nav[id === "services" ? "mill" : id] })), [t]);

  useEffect(() => {
    const release = () => { holdUntil.current = 0; };
    const events = ["scrollend", "wheel", "touchstart", "keydown"];
    events.forEach((name) => window.addEventListener(name, release, { passive: true }));
    return () => events.forEach((name) => window.removeEventListener(name, release));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting || Date.now() < holdUntil.current) return;
          // Sections without their own menu item light up their neighbour.
          const id = e.target.id === "sea" ? "home" : e.target.id === "faq" ? "contact" : e.target.id;
          setActive(id);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    [...ids, "sea", "faq"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView();
    setActive(id);
    setOpen(false);
  };

  return (
    <header className="site-header">
      <div>
        <div className="nav-bar">
          <a href="#home" className="nav-brand">{t.hero.title}</a>
          <NavLinks items={links} active={active} onPick={pick} />
          <div className="nav-end">
            <a className="nav-lang" href={t.otherLang.href} aria-label={t.otherLang.aria}>{t.otherLang.label}</a>
            <Button asChild className="btn btn--nav hidden sm:inline-flex">
              <a href={`tel:${shop.phones[0].tel}`}><Phone />{t.nav.call}</a>
            </Button>
            <Button
              variant="ghost" size="icon" className="nav-toggle lg:hidden"
              aria-label={t.nav.menu} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        <div id="mobile-menu" className={`mobile-menu lg:hidden ${open ? "is-open" : ""}`}>
          <ul>
            {ids.map((id) => (
              <li key={id}>
                <Button
                  variant="ghost" onClick={() => go(id)} aria-current={active === id ? "true" : undefined}
                  className="mobile-menu__link"
                >
                  {t.nav[id === "services" ? "mill" : id]}
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
