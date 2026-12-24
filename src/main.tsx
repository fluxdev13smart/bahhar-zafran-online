import "@fontsource-variable/alexandria";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const root = document.getElementById("root")!;
const lang = /^\/ar(\/|$)/.test(window.location.pathname) ? "ar" : "en";

// Production pages are prerendered, so attach to the existing markup.
if (root.hasChildNodes()) {
  hydrateRoot(root, <App lang={lang} />);
} else {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  createRoot(root).render(<App lang={lang} />);
}
