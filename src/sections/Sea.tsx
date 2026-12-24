import SaffronSea from "@/components/SaffronSea";
import type { Copy } from "@/content";

const Sea = ({ t }: { t: Copy }) => (
  <section id="sea" className="sea">
    <header className="wrap sea__head">
      <h2 data-reveal>{t.sea.title}</h2>
      <p data-reveal>{t.sea.hint}</p>
    </header>
    <SaffronSea />
  </section>
);

export default Sea;
