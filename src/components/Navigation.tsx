import React, { useEffect, useState } from 'react';
import { Phone, Home, Info, Settings, MapPin, Navigation as DirectionsIcon } from 'lucide-react';
import GlassSurface from '@/components/GlassSurface';
import GooeyNav from '@/components/GooeyNav';
import { Button } from '@/components/ui/button';

const links = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: Info },
  { id: 'services', label: 'Services', icon: Settings },
  { id: 'contact', label: 'Contact', icon: Phone },
  { id: 'location', label: 'Location', icon: MapPin },
];

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id === 'products' ? 'about' : entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    [...links.map((l) => l.id), 'products'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(sectionId);
    setIsMenuOpen(false);
  };

  const activeIndex = Math.max(0, links.findIndex((link) => link.id === activeSection));

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <GlassSurface
          width="100%"
          height="auto"
          borderRadius={28}
          borderWidth={0.045}
          brightness={62}
          opacity={0.72}
          blur={9}
          displace={0.4}
          backgroundOpacity={scrolled ? 0.12 : 0.08}
          saturation={1.18}
          distortionScale={-72}
          redOffset={0}
          greenOffset={7}
          blueOffset={14}
          className="pointer-events-auto mt-3 nav-surface"
        >
        <nav className="flex w-full items-center justify-between gap-3 px-3 py-1.5 sm:pl-4">
          <Button
            onClick={() => scrollToSection('home')}
            variant="ghost" className="press h-auto flex-col items-start gap-0 p-0 text-left leading-tight hover:bg-transparent"
            aria-label="Bahar Al Zafran — back to top"
          >
            <span className="block font-playfair text-base sm:text-lg font-bold text-primary">
              Bahar Al Zafran
            </span>
            <span className="block font-noto-kufi text-[10px] text-muted-foreground arabic-text">
              مطحنة و اعشاب بحرالزعفران
            </span>
          </Button>

          {/* Desktop segmented control */}
          <div className="hidden md:flex items-center rounded-2xl border border-border/60 bg-background/15">
            <GooeyNav
              items={links.map(({ id, label }) => ({ id, label }))}
              activeIndex={activeIndex}
              particleCount={15}
              particleDistances={[90, 10]}
              particleR={100}
              animationTime={600}
              timeVariance={300}
              colors={[1, 2, 3, 1, 2, 3, 1, 4]}
              onSelect={scrollToSection}
            />
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={() => window.open('tel:+97142857715', '_self')}
              className="press hidden sm:inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              <Phone className="w-4 h-4" />
              Call
            </Button>

            {/* Mobile menu toggle */}
            <label className="hamburger md:hidden pr-1" aria-label="Toggle menu">
              <input
                type="checkbox"
                 aria-label="Toggle menu"
                 aria-expanded={isMenuOpen}
                checked={isMenuOpen}
                onChange={() => setIsMenuOpen(!isMenuOpen)}
              />
              <svg viewBox="0 0 32 32">
                <path
                  className="line line-top-bottom"
                  d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
                />
                <path className="line" d="M7 16 27 16" />
              </svg>
            </label>
          </div>
        </nav>
        </GlassSurface>

        {/* Mobile sheet */}
        <div
          className={`mobile-menu-sheet pointer-events-auto md:hidden transform-gpu overflow-hidden ${
            isMenuOpen
              ? 'opacity-100 translate-y-0 scale-100 mt-3'
              : 'opacity-0 -translate-y-2 scale-[0.97] mt-0 pointer-events-none'
          }`}
          style={{ maxHeight: isMenuOpen ? '30rem' : '0rem' }}
          {...(!isMenuOpen ? { inert: '' } : {})}
          aria-hidden={!isMenuOpen}
        >
          <GlassSurface
            width="100%"
            height="auto"
            borderRadius={28}
            borderWidth={0.05}
            brightness={58}
            opacity={0.72}
            blur={10}
            backgroundOpacity={0.08}
            saturation={1.1}
            distortionScale={-58}
            className="mobile-nav-surface"
          >
          <ul className="w-full p-2">
            {links.map((link) => (
              <li key={link.id}>
                <Button
                  onClick={() => scrollToSection(link.id)}
                  variant="ghost" className={`press h-auto justify-start flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-base font-medium transition-colors duration-300 ${
                    activeSection === link.id
                      ? 'nav-link-active bg-primary'
                      : 'nav-link hover:bg-background/10'
                  }`}
                >
                  <link.icon className="w-5 h-5" />
                  {link.label}
                </Button>
              </li>
            ))}
            <li>
              <Button
                onClick={() =>
                  window.open('https://maps.app.goo.gl/2r8qcDyauneKaFi47', '_blank')
                }
                variant="ghost" className="press nav-link h-auto justify-start flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-base font-medium hover:bg-background/10"
              >
                <DirectionsIcon className="w-5 h-5" />
                Directions
              </Button>
            </li>
          </ul>
          </GlassSurface>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
