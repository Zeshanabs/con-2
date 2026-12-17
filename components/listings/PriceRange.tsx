"use client";
import { PRICE_STEPS, MAX_IDX } from "@/lib/filters";
import { formatPKR } from "@/lib/format";

/** Dual-handle price slider in PKR (Lac / Crore). Values are indexes into PRICE_STEPS. */
export function PriceRange({ value, onChange }: { value: [number, number]; onChange: (v: [number, number]) => void }) {
  const [lo, hi] = value;
  const pct = (i: number) => (i / MAX_IDX) * 100;
  const label = (i: number, isMax: boolean) => (isMax && i >= MAX_IDX ? "Any" : i === 0 ? "PKR 0" : formatPKR(PRICE_STEPS[i]));
  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-2 text-[13px] font-semibold text-navy">
        <span className="rounded-full bg-ivory px-2.5 py-1">{label(lo, false)}</span>
        <span className="text-navy/30">—</span>
        <span className="rounded-full bg-ivory px-2.5 py-1">{label(hi, true)}</span>
      </div>
      <div className="dual-range">
        <div className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-line" />
        <div className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-navy" style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }} />
        <input
          type="range"
          min={0}
          max={MAX_IDX}
          step={1}
          value={lo}
          aria-label="Minimum price"
          aria-valuetext={label(lo, false)}
          onChange={(e) => onChange([Math.min(Number(e.target.value), hi - 1), hi])}
          style={{ zIndex: lo > MAX_IDX - 2 ? 5 : 3 }}
        />
        <input
          type="range"
          min={0}
          max={MAX_IDX}
          step={1}
          value={hi}
          aria-label="Maximum price"
          aria-valuetext={label(hi, true)}
          onChange={(e) => onChange([lo, Math.max(Number(e.target.value), lo + 1)])}
          style={{ zIndex: 4 }}
        />
      </div>
      <div className="mt-1 flex justify-between text-[10.5px] text-navy/40">
        <span>PKR 0</span><span>25 Crore +</span>
      </div>
    </div>
  );
}
