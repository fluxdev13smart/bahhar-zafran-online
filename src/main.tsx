import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/el-messiri/600.css";
import "@fontsource/el-messiri/700.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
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
