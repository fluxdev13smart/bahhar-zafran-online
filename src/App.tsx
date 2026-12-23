import { useCallback, useState } from "react";
import useReveal from "./components/useReveal";
import LoadingScreen from "./components/LoadingScreen";
import GradualBlur from "./components/GradualBlur";
import Navigation from "./components/Navigation";
import ActionBar from "./components/ActionBar";
import Hero from "./sections/Hero";
import Shelves from "./sections/Shelves";
import GrindList from "./sections/GrindList";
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
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <a href="#main-content" className="skip-link">{t.skip}</a>
      <Navigation t={t} />
      <main id="main-content">
        <Hero lang={lang} ready={ready} />
        <Shelves t={t} />
        <GrindList lang={lang} />
        <Mill t={t} />
        <About t={t} />
        <Visit t={t} />
        <Faq t={t} />
      </main>
      <Footer t={t} />
      <GradualBlur />
      <ActionBar t={t} />
    </>
  );
};

export default App;
