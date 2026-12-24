import { useEffect, useRef, useState, type MouseEvent } from "react";

const sparks = ["#ffb21c", "#ff7a18", "#e8350f", "#ffd76a"];

interface Props {
  items: { id: string; label: string }[];
  active: string;
  onPick: (id: string) => void;
}

/** Desktop links: a gold pill slides to the current section, with a burst of sparks on click. */
const NavLinks = ({ items, active, onPick }: Props) => {
  const list = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState({ x: 0, w: 0 });

  useEffect(() => {
    const measure = () => {
      const link = list.current?.querySelector<HTMLElement>('[aria-current="true"]');
      // Keep the last position while hidden, so the pill fades out in place.
      setPill((old) => (link ? { x: link.offsetLeft, w: link.offsetWidth } : { ...old, w: 0 }));
    };
    measure();
    // Fonts arriving or the window resizing moves the links.
    const resized = new ResizeObserver(measure);
    resized.observe(list.current!);
    document.fonts?.ready.then(measure);
    return () => resized.disconnect();
  }, [active, items]);

  const burst = (link: HTMLElement) => {
    const host = list.current;
    if (!host || !link.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    host.querySelectorAll(".spark").forEach((s) => s.remove());
    const box = link.getBoundingClientRect();
    const base = host.getBoundingClientRect();
    const cx = box.left - base.left + box.width / 2;
    const cy = box.top - base.top + box.height / 2;
    for (let i = 0; i < 18; i++) {
      const spark = document.createElement("i");
      spark.className = "spark";
      spark.setAttribute("aria-hidden", "true");
      spark.style.left = `${cx}px`;
      spark.style.top = `${cy}px`;
      spark.style.background = sparks[i % sparks.length];
      host.appendChild(spark);
      const angle = (i / 18) * Math.PI * 2 + Math.random() * 0.4;
      const far = 0.9 + Math.random() * 0.5;
      const x = Math.cos(angle) * (box.width / 2 + 14) * far;
      const y = Math.sin(angle) * (box.height / 2 + 14) * far;
      const run = spark.animate(
        [
          { transform: `translate(-50%, -50%) translate(${x * 0.35}px, ${y * 0.35}px) scale(1)`, opacity: 1 },
          { transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(0.8)`, opacity: 1, offset: 0.6 },
          { transform: `translate(-50%, -50%) translate(${x * 1.15}px, ${y * 1.15 - 6}px) scale(0)`, opacity: 0 },
        ],
        { duration: 500 + Math.random() * 250, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" },
      );
      run.onfinish = () => spark.remove();
    }
  };

  const click = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    onPick(id);
    burst(e.currentTarget);
  };

  return (
    <ul className="nav-links" ref={list}>
      <li className="nav-pill" aria-hidden="true" style={{ width: pill.w, transform: `translateX(${pill.x}px)`, opacity: pill.w ? 1 : 0 }} />
      {items.map(({ id, label }) => (
        <li key={id}>
          <a href={`#${id}`} aria-current={active === id ? "true" : undefined} onClick={(e) => click(e, id)}>{label}</a>
        </li>
      ))}
    </ul>
  );
};

export default NavLinks;
