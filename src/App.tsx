import { useCallback, useState } from "react";
import useReveal from "./components/useReveal";
import LoadingScreen from "./components/LoadingScreen";
import Navigation from "./components/Navigation";
import ActionBar from "./components/ActionBar";
import GradualBlur from "./components/GradualBlur";
import Hero from "./sections/Hero";
import Sea from "./sections/Sea";
import Shelves from "./sections/Shelves";
import Mill from "./sections/Mill";
import About from "./sections/About";
import Visit from "./sections/Visit";
import Faq from "./sections/Faq";
import Footer from "./sections/Footer";
import { copy, type Lang } from "./content";

const App = ({ lang }: { lang: Lang }) => {
  // Loader completion lives at the root so entrance animations can't run behind it.
  const [ready, setReady] = useState(false);
  const onFinished = useCallback(() => setReady(true), []);
  const t = copy[lang];
  useReveal();

  return (
    <>
      <LoadingScreen onFinished={onFinished} />
      <a href="#main-content" className="skip-link">{t.skip}</a>
      <Navigation t={t} />
      <main id="main-content">
        <Hero lang={lang} ready={ready} />
        <Sea t={t} />
        <Shelves t={t} />
        <Mill t={t} />
        <About t={t} />
        <Visit t={t} />
        <Faq t={t} />
      </main>
      <Footer t={t} />
      <GradualBlur height="7.5rem" strength={2} />
      <ActionBar t={t} />
    </>
  );
};

export default App;
