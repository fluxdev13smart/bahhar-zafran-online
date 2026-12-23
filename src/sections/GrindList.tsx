import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import GrindVisual from "@/components/GrindVisual";
import { WhatsAppGlyph } from "@/components/WhatsAppButton";
import { copy, grinds, pantry, shop, type Grind, type Lang } from "@/content";

type Line = { id: string; size: number; grind: Grind };
const KEY = "baz-grind-list";

const isLine = (l: Line) => pantry.some((p) => p.id === l?.id && p.sizes.includes(l.size)) && grinds.includes(l.grind);

const GrindList = ({ lang }: { lang: Lang }) => {
  const t = copy[lang].order;
  const [itemId, setItemId] = useState(pantry[1].id);
  const [size, setSize] = useState(pantry[1].sizes[1]);
  const [grind, setGrind] = useState<Grind>("medium");
  const [lines, setLines] = useState<Line[]>([]);
  const [notes, setNotes] = useState("");
  const [delivery, setDelivery] = useState(false);
  const [restored, setRestored] = useState(false);

  const item = pantry.find((p) => p.id === itemId)!;
  const amount = (value: number) => (value >= 1000 ? `${value / 1000} ${t.kg}` : `${value} ${t.g}`);
  const name = (id: string) => pantry.find((p) => p.id === id)![lang];

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(saved)) setLines(saved.filter(isLine));
    } catch { /* storage is optional */ }
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* storage is optional */ }
  }, [lines, restored]);

  const choose = (id: string) => {
    const next = pantry.find((p) => p.id === id)!;
    setItemId(id);
    setSize(next.sizes[1]);
  };

  // A repeat of the same spice and grind replaces the earlier line.
  const add = () =>
    setLines((all) => [...all.filter((l) => !(l.id === itemId && l.grind === grind)), { id: itemId, size, grind }]);

  const message = [
    t.greeting,
    ...lines.map((l) => `• ${[name(l.id), amount(l.size), t.grinds[l.grind]].join(lang === "ar" ? "، " : ", ")}`),
    notes.trim() && `${t.notes} ${notes.trim()}`,
    delivery ? t.delivery : t.pickup,
  ].filter(Boolean).join("\n");
  const canSend = lines.length > 0 || notes.trim().length > 0;
  const href = `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <section id="order" className="section section--ink">
      <div className="wrap">
        <header className="section__head">
          <h2>{t.title}</h2>
          <p>{t.lead}</p>
        </header>
        <div className="order">
          <div>
            <div className="chips" role="group" aria-label={t.title}>
              {pantry.map((p) => (
                <Button key={p.id} variant="ghost" className="chip" aria-pressed={p.id === itemId} onClick={() => choose(p.id)}>
                  {p[lang]}
                </Button>
              ))}
            </div>

            <fieldset className="field">
              <legend>{t.size}</legend>
              <div className="chips">
                {item.sizes.map((s) => (
                  <Button key={s} variant="ghost" className="chip" aria-pressed={s === size} onClick={() => setSize(s)}>{amount(s)}</Button>
                ))}
              </div>
            </fieldset>

            <fieldset className="field">
              <legend>{t.grind}</legend>
              <div className="segmented">
                {grinds.map((g) => (
                  <Button key={g} variant="ghost" className="chip" aria-pressed={g === grind} onClick={() => setGrind(g)}>{t.grinds[g]}</Button>
                ))}
              </div>
              <GrindVisual grind={grind} />
              <p className="grind-help">{t.grindHelp[grind]}</p>
            </fieldset>

            <Button className="btn-saffron w-full sm:w-auto" onClick={add}><Plus />{t.add}</Button>
          </div>

          <div className="slip">
            <h3>{t.list}</h3>
            <div aria-live="polite">
              {lines.length === 0 ? (
                <p className="slip__empty">{t.empty}</p>
              ) : (
                <ul>
                  {lines.map((l) => (
                    <li key={`${l.id}-${l.grind}`}>
                      <span><strong>{name(l.id)}</strong>{t.grinds[l.grind]}</span>
                      <bdi>{amount(l.size)}</bdi>
                      <Button
                        variant="ghost" size="icon" className="slip__remove"
                        aria-label={`${t.remove} ${name(l.id)}, ${t.grinds[l.grind]}`}
                        onClick={() => setLines((all) => all.filter((x) => x !== l))}
                      >
                        <Trash2 />
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <label className="slip__label" htmlFor="notes">{t.notes}</label>
            <textarea id="notes" rows={2} maxLength={300} value={notes} placeholder={t.notesHint} onChange={(e) => setNotes(e.target.value)} />

            <fieldset>
              <legend className="slip__label">{t.how}</legend>
              <div className="segmented segmented--two">
                <Button variant="ghost" className="chip chip--paper" aria-pressed={!delivery} onClick={() => setDelivery(false)}>{t.pickup}</Button>
                <Button variant="ghost" className="chip chip--paper" aria-pressed={delivery} onClick={() => setDelivery(true)}>{t.delivery}</Button>
              </div>
            </fieldset>

            {canSend ? (
              <Button asChild className="btn-whatsapp">
                <a href={href} target="_blank" rel="noopener noreferrer"><WhatsAppGlyph />{t.send}</a>
              </Button>
            ) : (
              <Button className="btn-whatsapp" disabled><WhatsAppGlyph />{t.send}</Button>
            )}
            <p className="slip__note">{t.confirm}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrindList;
