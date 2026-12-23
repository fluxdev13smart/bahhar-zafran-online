import { useEffect, useState } from "react";
import { shop, type Copy } from "@/content";

type State = keyof Copy["status"];

const current = (): State => {
  const now = new Date();
  // Dubai is UTC+4 all year.
  const minutes = (now.getUTCHours() * 60 + now.getUTCMinutes() + 240) % 1440;
  if (minutes < shop.opens || minutes >= shop.closes) return "closed";
  return minutes >= shop.closes - 60 ? "closing" : "open";
};

const OpenStatus = ({ t }: { t: Copy }) => {
  const [state, setState] = useState<State>("always");
  useEffect(() => {
    const update = () => setState(current());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return <p className={`open-status open-status--${state}`}>{t.status[state]}</p>;
};

export default OpenStatus;
