"use client";
import { useId, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { construction } from "@/lib/data";
import { formatPKR, formatNumber } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import { Icon } from "./Icon";

/**
 * Construction cost calculator: covered area (sq ft) × rate per sq ft for the chosen finish level.
 * Rates live in data/construction.json (placeholder values — update to current market rates).
 */
export function CostCalculator({ dark = false, initialArea = 2250, initialFinish = "standard", detailed = false }: { dark?: boolean; initialArea?: number; initialFinish?: string; detailed?: boolean }) {
  const uid = useId();
  const levels = construction.finishLevels;
  const [area, setArea] = useState(initialArea);
  const [finish, setFinish] = useState(levels.some((l) => l.id === initialFinish) ? initialFinish : "standard");
  const level = levels.find((l) => l.id === finish)!;
  const total = area * level.rate;
  const greyShare = Math.min(1, levels[0].rate / level.rate);

  const presets = useMemo(
    () => construction.plotSizes.slice(0, 4).map((p) => ({ label: `${p.label} · 2 floors`, sqft: p.sqftPerFloor * 2 })),
    []
  );

  const t = dark
    ? { text: "text-white", sub: "text-white/60", box: "bg-white/[0.06] border-white/10", chip: "border-white/15 text-white/80 hover:border-bronze-300", active: "bg-bronze border-bronze text-white" }
    : { text: "text-navy", sub: "text-navy/60", box: "bg-ivory-50 border-line", chip: "border-line text-navy/80 hover:border-bronze bg-white", active: "bg-navy border-navy text-white" };

  const msg = `Hi Kharal's, I'd like a construction quote.\n• Covered area: ${formatNumber(area)} sq ft\n• Finish: ${level.label}\n• Calculator estimate: ${formatPKR(total)}`;

  return (
    <div className={`grid gap-6 ${detailed ? "lg:grid-cols-[1.2fr_1fr]" : "md:grid-cols-[1.25fr_1fr]"}`}>
      <div className="space-y-6">
        <div>
          <div className="flex items-end justify-between gap-4">
            <label htmlFor={`${uid}-area`} className={`label ${dark ? "text-white/60" : ""}`}>Covered area (sq ft)</label>
            <input
              aria-label="Covered area in square feet"
              type="number"
              min={500}
              max={20000}
              step={50}
              value={area}
              onChange={(e) => setArea(Math.max(0, Number(e.target.value) || 0))}
              className={`w-28 rounded-soft border px-3 py-1.5 text-right text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-bronze/40 ${dark ? "border-white/15 bg-white/5 text-white" : "border-line bg-white text-navy"}`}
            />
          </div>
          <input id={`${uid}-area`} type="range" min={500} max={12000} step={50} value={Math.min(area, 12000)} onChange={(e) => setArea(Number(e.target.value))} className="mt-3 w-full" style={{ accentColor: "#AA784E" }} />
          <div className="mt-3 flex flex-wrap gap-2">
            {presets.map((p) => (
              <button key={p.label} type="button" onClick={() => setArea(p.sqft)} className={`rounded-full border px-3 py-1 text-[11.5px] font-medium transition ${area === p.sqft ? t.active : t.chip}`}>
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <fieldset>
          <legend className={`label ${dark ? "text-white/60" : ""}`}>Finish level</legend>
          <div className="grid grid-cols-2 gap-2">
            {levels.map((l) => (
              <label key={l.id} className={`cursor-pointer rounded-soft border p-3 transition focus-within:ring-2 focus-within:ring-bronze ${finish === l.id ? t.active : t.chip}`}>
                <input type="radio" name={`${uid}-finish`} value={l.id} checked={finish === l.id} onChange={() => setFinish(l.id)} className="sr-only" />
                <span className="block text-[13px] font-semibold">{l.label}</span>
                <span className={`block text-[11.5px] ${finish === l.id ? "text-white/75" : dark ? "text-white/50" : "text-navy/55"}`}>PKR {formatNumber(l.rate)}/sq ft*</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className={`flex flex-col justify-between rounded-card border p-6 ${t.box}`}>
        <div>
          <p className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${dark ? "text-bronze-300" : "text-bronze"}`}>Estimated cost</p>
          <AnimatePresence mode="popLayout">
            <motion.p key={total} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className={`mt-2 font-serif text-4xl ${t.text}`} aria-live="polite">
              {formatPKR(total)}
            </motion.p>
          </AnimatePresence>
          <p className={`mt-2 text-sm ${t.sub}`}>
            {formatNumber(area)} sq ft × PKR {formatNumber(level.rate)} ({level.label.toLowerCase()})
          </p>
          {detailed && (
            <div className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between"><span className={t.sub}>Grey structure</span><span className={`font-semibold ${t.text}`}>{formatPKR(total * greyShare)}</span></div>
              <div className="flex justify-between"><span className={t.sub}>Finishing</span><span className={`font-semibold ${t.text}`}>{formatPKR(total * (1 - greyShare))}</span></div>
              <div className={`h-2 overflow-hidden rounded-full ${dark ? "bg-white/10" : "bg-line"}`}>
                <motion.div className="h-full bg-bronze" animate={{ width: `${greyShare * 100}%` }} />
              </div>
              <p className={`text-[12px] ${t.sub}`}>Excludes plot, approvals and utility connection fees.</p>
            </div>
          )}
        </div>
        <div className="mt-6 space-y-2">
          <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { source: "cost_calculator", area, finish })} className="btn-bronze w-full">
            <Icon name="whatsapp" size={18} /> Get a detailed quote
          </a>
          <p className={`text-center text-[11px] ${t.sub}`}>* Indicative rates; final quote after site visit.</p>
        </div>
      </div>
    </div>
  );
}
