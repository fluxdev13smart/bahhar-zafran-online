import { Bird, Leaf } from "lucide-react";
import Picture from "@/components/Picture";
import type { Copy, images } from "@/content";

const photos: [keyof typeof images, keyof Copy["shelves"]["items"]][] = [
  ["saffron", "saffron"],
  ["spices", "spices"],
  ["oils", "oils"],
  ["instore", "grocery"],
];
const plain = [["herbs", Leaf], ["feed", Bird]] as const;

const Shelves = ({ t }: { t: Copy }) => (
  <section id="products" className="section">
    <div className="wrap">
      <header className="section__head">
        <h2>{t.shelves.title}</h2>
        <p>{t.shelves.lead}</p>
      </header>
      <div className="shelf-grid">
        {photos.map(([photo, key]) => (
          <article key={key} className={`shelf shelf--photo shelf--${key}`} data-reveal>
            <Picture name={photo} alt="" sizes="(min-width: 768px) 660px, 100vw" />
            <div className="shelf__label glass">
              <h3>{t.shelves.items[key][0]}</h3>
              <p>{t.shelves.items[key][1]}</p>
            </div>
          </article>
        ))}
        {plain.map(([key, Icon]) => (
          <article key={key} className={`shelf shelf--plain shelf--${key} glass`} data-reveal>
            <Icon aria-hidden="true" />
            <div>
              <h3>{t.shelves.items[key][0]}</h3>
              <p>{t.shelves.items[key][1]}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Shelves;
