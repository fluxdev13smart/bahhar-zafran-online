import { renderToString } from "react-dom/server";
import App from "./App";
import { copy, shop, type Lang } from "./content";

export const render = (lang: Lang) => renderToString(<App lang={lang} />);
export { copy, shop };
