import { useMemo } from "react";
import type { Grind } from "@/content";

const settings: Record<Grind, { count: number; size: number }> = {
  whole: { count: 26, size: 13 },
  coarse: { count: 80, size: 7 },
  medium: { count: 220, size: 3.8 },
  fine: { count: 620, size: 1.7 },
};

/** A small heap that shows what each grind looks like. Seeded, so server and browser draw the same thing. */
const GrindVisual = ({ grind }: { grind: Grind }) => {
  const grains = useMemo(() => {
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const { count, size } = settings[grind];
    return Array.from({ length: count }, () => {
      const x = (random() + random() + random()) / 3; // bunch toward the middle
      const height = Math.max(0, 1 - Math.pow(Math.abs(x - 0.5) * 2.6, 2)) * 74;
      return {
        x: +(x * 320).toFixed(1),
        y: +(104 - random() * height).toFixed(1),
        rx: +(size * (0.7 + random() * 0.6)).toFixed(1),
        ry: +(size * (0.45 + random() * 0.35)).toFixed(1),
        r: Math.round(random() * 180),
        tone: Math.floor(random() * 4),
      };
    });
  }, [grind]);

  return (
    <svg key={grind} className="grind-visual" viewBox="0 0 320 120" aria-hidden="true">
      {grains.map((g, i) => (
        <ellipse key={i} cx={g.x} cy={g.y} rx={g.rx} ry={g.ry} transform={`rotate(${g.r} ${g.x} ${g.y})`} className={`grain grain--${g.tone}`} />
      ))}
    </svg>
  );
};

export default GrindVisual;
