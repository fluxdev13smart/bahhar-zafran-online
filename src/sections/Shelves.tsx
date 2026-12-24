import { useEffect, useRef, useState } from "react";
import Picture from "@/components/Picture";
import type { Copy, images } from "@/content";

type Key = keyof Copy["shelves"]["items"];
const shelves: [Key, keyof typeof images][] = [
  ["saffron", "saffron"],
  ["spices", "spices"],
  ["oils", "oils"],
  ["grocery", "instore"],
  ["herbs", "instore"],
  ["feed", "exterior"],
];

/** A tall list of what's sold; the large photo follows whichever shelf you're reading. */
const Shelves = ({ t }: { t: Copy }) => {
  const [active, setActive] = useState<Key>("saffron");
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive((e.target as HTMLElement).dataset.shelf as Key)),
      { rootMargin: "-48% 0px -48% 0px" },
    );
    list.current?.querySelectorAll("[data-shelf]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="products" className="shelves">
      <div className="shelves__stage" aria-hidden="true">
        {shelves.map(([key, photo]) => (
          <Picture key={key} name={photo} alt="" sizes="(min-width: 900px) 55vw, 1px" className={`crop--${key} ${key === active ? "is-on" : ""}`} />
        ))}
      </div>
      <div className="shelves__text">
        <h2 data-reveal>{t.shelves.title}</h2>
        <p data-reveal>{t.shelves.lead}</p>
        <ul ref={list}>
          {shelves.map(([key, photo]) => (
            <li key={key} data-shelf={key} className={key === active ? "is-on" : ""} onPointerEnter={() => setActive(key)}>
              <Picture name={photo} alt="" sizes="(min-width: 900px) 1px, 100vw" className={`crop--${key}`} />
              <h3>{t.shelves.items[key][0]}</h3>
              <p>{t.shelves.items[key][1]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Shelves;
