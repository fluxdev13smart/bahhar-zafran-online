import { useEffect, useRef } from "react";

type Thread = { x: number; y: number; a: number; s: number; k: number; dx: number; dy: number; turn: number; phase: number };

const reds = ["#7d0b06", "#a31108", "#c41b0b", "#df2f0e", "#f04d12"];

/** One thread, drawn once and stamped many times: thin red strand, flared tip, sometimes a pale tail. */
const sprite = (i: number) => {
  const c = document.createElement("canvas");
  c.width = 120;
  c.height = 44;
  const g = c.getContext("2d")!;
  const bend = [-14, -8, -3, 4, 9, 15, -11, 12][i];
  g.lineCap = "round";
  g.strokeStyle = reds[i % reds.length];
  for (let n = 0; n < 20; n++) {
    const at = (u: number) => [8 + 100 * u, 22 + bend * 4 * u * (1 - u) + Math.sin(u * 7 + i) * 1.6];
    g.lineWidth = 2 + (n / 20) ** 3 * 6;
    g.beginPath();
    g.moveTo(...(at(n / 20) as [number, number]));
    g.lineTo(...(at((n + 1) / 20) as [number, number]));
    g.stroke();
  }
  if (i % 3 === 0) {
    g.strokeStyle = "#f7a823";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(9, 22);
    g.lineTo(2, 22 - bend / 3);
    g.stroke();
  }
  return c;
};

/** A sea of saffron that drifts, and parts around a finger or cursor. Decorative: the photo behind is the fallback. */
const SaffronSea = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const g = canvas.getContext("2d");
    if (!g) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sprites = Array.from({ length: 8 }, (_, i) => sprite(i));
    const finger = { x: 0, y: 0, down: false };
    let threads: Thread[] = [];
    // Most threads are painted once into this bed; only the top layer moves, which keeps phones smooth.
    const bed = document.createElement("canvas");
    let w = 0, h = 0, ratio = 1, frame = 0, last = 0, visible = false;

    const draw = (time: number) => {
      const t = time / 1000;
      // The same speed on 60Hz and 144Hz screens, and no leap after a pause.
      const ease = 1 - Math.exp(-Math.min(50, time - last) / 110);
      last = time;
      const reach = 150 * ratio;
      g.clearRect(0, 0, w, h);
      g.drawImage(bed, 0, 0);
      for (const p of threads) {
        const swell = Math.sin(p.x * 0.008 + p.y * 0.017 - t * 1.1);
        // Each thread glides to one resting spot measured from its home, so it can't bounce or jitter.
        let toX = 0, toY = 0, toTurn = 0;
        if (finger.down) {
          const rx = p.x - finger.x, ry = p.y - finger.y;
          const d = Math.hypot(rx, ry) || 1;
          if (d < reach) {
            const push = (reach - d) * 0.8;
            toX = (rx / d) * push;
            toY = (ry / d) * push;
            toTurn = (1 - d / reach) * (rx > 0 ? 0.6 : -0.6);
          }
        }
        p.dx += (toX - p.dx) * ease;
        p.dy += (toY - p.dy) * ease;
        p.turn += (toTurn - p.turn) * ease;
        const x = p.x + p.dx + Math.cos(t * 0.6 + p.phase) * 5;
        const y = p.y + p.dy + swell * 11;
        const angle = p.a + swell * 0.28 + p.turn;
        const cos = Math.cos(angle) * p.s, sin = Math.sin(angle) * p.s;
        g.setTransform(cos, sin, -sin, cos, x, y);
        g.drawImage(sprites[p.k], -60, -22);
      }
      g.setTransform(1, 0, 0, 1, 0, 0);
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (still) draw(0);
      else if (visible) frame = requestAnimationFrame(loop);
    };

    const build = () => {
      ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.width = Math.round(canvas.clientWidth * ratio);
      h = canvas.height = Math.round(canvas.clientHeight * ratio);
      const count = Math.min(2000, Math.round((w * h) / (ratio * ratio * 380)));
      // A fixed sequence keeps the sea the same from one resize to the next.
      let seed = 7;
      const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const make = (): Thread => ({
        x: rand() * (w + 60) - 30, y: rand() * (h + 40) - 20,
        a: (rand() - 0.5) * 2.4 + (rand() > 0.5 ? Math.PI : 0),
        s: (0.34 + rand() * 0.3) * ratio, k: Math.floor(rand() * 8),
        dx: 0, dy: 0, turn: 0, phase: rand() * 6.3,
      });
      bed.width = w;
      bed.height = h;
      const under = bed.getContext("2d")!;
      under.globalAlpha = 0.28;
      for (let n = count; n > 0; n--) {
        const p = make();
        const cos = Math.cos(p.a) * p.s, sin = Math.sin(p.a) * p.s;
        under.setTransform(cos, sin, -sin, cos, p.x, p.y);
        under.drawImage(sprites[p.k], -60, -22);
      }
      threads = Array.from({ length: count }, make);
      sync();
    };

    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      finger.x = ((e.clientX - box.left) / box.width) * w;
      finger.y = ((e.clientY - box.top) / box.height) * h;
      finger.down = true;
    };
    // Also on scroll: the page slides under a resting mouse without any pointer event.
    const lift = () => { finger.down = false; };
    window.addEventListener("scroll", lift, { passive: true });

    const resized = new ResizeObserver(build);
    resized.observe(canvas);
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
    seen.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", move);
    canvas.addEventListener("pointerleave", lift);
    canvas.addEventListener("pointercancel", lift);
    canvas.addEventListener("pointerup", lift);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", lift);
      resized.disconnect();
      seen.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", move);
      canvas.removeEventListener("pointerleave", lift);
      canvas.removeEventListener("pointercancel", lift);
      canvas.removeEventListener("pointerup", lift);
    };
  }, []);

  return <canvas ref={ref} className="sea__canvas" aria-hidden="true" />;
};

export default SaffronSea;
