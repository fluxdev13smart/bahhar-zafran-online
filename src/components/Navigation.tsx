import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { shop, type Copy } from "@/content";

const ids = ["home", "products", "services", "about", "contact"] as const;

const Navigation = ({ t }: { t: Copy }) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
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
          <ul className="nav-links">
            {ids.slice(1).map((id) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? "true" : undefined}>{t.nav[id === "services" ? "mill" : id]}</a>
              </li>
            ))}
          </ul>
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
