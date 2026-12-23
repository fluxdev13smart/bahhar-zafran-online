import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import GlassSurface from "@/components/GlassSurface";
import GooeyNav from "@/components/GooeyNav";
import { Button } from "@/components/ui/button";
import { shop, type Copy } from "@/content";

const ids = ["home", "products", "order", "about", "contact"] as const;

const Navigation = ({ t }: { t: Copy }) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          // Sections without their own menu item light up their neighbour.
          const id = e.target.id === "services" ? "order" : e.target.id === "faq" ? "contact" : e.target.id;
          setActive(id);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    [...ids, "services", "faq"].forEach((id) => {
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
      <div className="wrap-nav">
        <GlassSurface
          width="100%" height="auto" borderRadius={28} borderWidth={0.045} brightness={62} opacity={0.72}
          blur={9} displace={0.4} backgroundOpacity={0.1} saturation={1.2} distortionScale={-72}
          redOffset={0} greenOffset={7} blueOffset={14} className="nav-surface"
        >
          <div className="flex w-full items-center justify-between gap-2 px-2 py-1 sm:px-3">
            <a href="#home" className="nav-brand">{t.hero.title}</a>
            <div className="hidden lg:block">
              <GooeyNav
                items={ids.map((id) => ({ id, label: t.nav[id] }))}
                activeIndex={Math.max(0, ids.indexOf(active as (typeof ids)[number]))}
                onSelect={go}
              />
            </div>
            <div className="flex items-center gap-1.5">
              <a className="nav-lang" href={t.otherLang.href} aria-label={t.otherLang.aria}>{t.otherLang.label}</a>
              <Button asChild className="hidden sm:inline-flex rounded-2xl">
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
        </GlassSurface>

        <div id="mobile-menu" className={`mobile-menu lg:hidden ${open ? "is-open" : ""}`}>
          <ul>
            {ids.map((id) => (
              <li key={id}>
                <Button
                  variant="ghost" onClick={() => go(id)} aria-current={active === id ? "true" : undefined}
                  className="mobile-menu__link"
                >
                  {t.nav[id]}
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
