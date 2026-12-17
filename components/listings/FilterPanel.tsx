"use client";
import { useId } from "react";
import type { Filters } from "@/lib/filters";
import { AREA_BUCKETS } from "@/lib/filters";
import type { PropertyType, Purpose } from "@/lib/types";
import { societies, TYPE_SINGULAR } from "@/lib/data";
import { PriceRange } from "./PriceRange";
import { Icon } from "../Icon";

const TYPES = Object.keys(TYPE_SINGULAR) as PropertyType[];

/** Left sidebar filters (also used inside the mobile drawer). */
export function FilterPanel({ filters, onChange, onReset, lockSociety = false }: { filters: Filters; onChange: (f: Partial<Filters>) => void; onReset: () => void; lockSociety?: boolean }) {
  const uid = useId();
  const togglePurpose = (p: Purpose) => {
    const has = filters.purposes.includes(p);
    onChange({ purposes: has ? filters.purposes.filter((x) => x !== p) : [...filters.purposes, p] });
  };
  const toggleType = (t: PropertyType) => {
    const has = filters.types.includes(t);
    onChange({ types: has ? filters.types.filter((x) => x !== t) : [...filters.types, t] });
  };

  return (
    <div className="space-y-7">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-sans text-sm font-bold uppercase tracking-[0.14em]">
          <Icon name="filter" size={16} /> Filters
        </h2>
        <button type="button" onClick={onReset} className="text-[12.5px] font-semibold text-bronze hover:underline">
          Reset all
        </button>
      </div>

      <fieldset>
        <legend className="label">Purpose</legend>
        <div className="grid grid-cols-2 gap-2">
          {(["sale", "rent"] as Purpose[]).map((p) => {
            const checked = filters.purposes.includes(p);
            return (
              <label key={p} className={`flex cursor-pointer items-center gap-2.5 rounded-soft border px-3 py-2.5 text-[13px] font-semibold transition focus-within:ring-2 focus-within:ring-bronze/40 ${checked ? "border-navy bg-navy/[0.03]" : "border-line bg-white hover:border-navy/30"}`}>
                <input type="checkbox" checked={checked} onChange={() => togglePurpose(p)} className="h-4 w-4 rounded border-line accent-navy" />
                {p === "sale" ? "Buy" : "Rent"}
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="label">Property type</legend>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => {
            const on = filters.types.includes(t);
            return (
              <button key={t} type="button" aria-pressed={on} onClick={() => toggleType(t)} className={`chip ${on ? "chip-active" : ""}`}>
                {on && <Icon name="check" size={12} />} {TYPE_SINGULAR[t]}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="label">Price (PKR)</legend>
        <PriceRange value={filters.price} onChange={(price) => onChange({ price })} />
      </fieldset>

      <fieldset>
        <legend className="label">Area</legend>
        <div className="grid grid-cols-2 gap-1 rounded-soft bg-ivory p-1">
          {AREA_BUCKETS.map((a) => (
            <button key={a.id} type="button" aria-pressed={filters.area === a.id} onClick={() => onChange({ area: a.id })} className={`rounded-[8px] px-2 py-2 text-[12px] font-semibold transition ${filters.area === a.id ? "bg-navy text-white shadow-card" : "text-navy/65 hover:text-navy"}`}>
              {a.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="label">Bedrooms (min)</legend>
        <div className="grid grid-cols-6 gap-1.5">
          {[0, 1, 2, 3, 4, 5].map((b) => (
            <button key={b} type="button" aria-pressed={filters.beds === b} aria-label={b === 0 ? "Any bedrooms" : `${b}${b === 5 ? " or more" : ""} bedrooms`} onClick={() => onChange({ beds: b })} className={`h-10 rounded-soft border text-[13px] font-semibold transition ${filters.beds === b ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy/40"}`}>
              {b === 0 ? "Any" : b === 5 ? "5+" : b}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor={`${uid}-society`} className="label">Society / sector</label>
        <div className="relative">
          <select id={`${uid}-society`} value={filters.society} disabled={lockSociety} onChange={(e) => onChange({ society: e.target.value })} className="input appearance-none pr-9">
            <option value="">All Islamabad</option>
            {societies.map((s) => (
              <option key={s.slug} value={s.slug}>{s.name}</option>
            ))}
          </select>
          <Icon name="chevronDown" size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-navy/40" />
        </div>
      </div>
    </div>
  );
}
