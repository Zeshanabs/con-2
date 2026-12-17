"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { listings as ALL, societies } from "@/lib/data";
import { applyFilters, activeFilterCount, DEFAULT_FILTERS, filtersToQuery, SORTS, type Filters, type SortKey } from "@/lib/filters";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { track } from "@/lib/analytics";
import { waLink } from "@/lib/whatsapp";
import { ListingCard } from "../ListingCard";
import { FilterPanel } from "./FilterPanel";
import { DynamicMap } from "./MapLoader";
import { Icon } from "../Icon";

/**
 * LISTINGS PAGE — 3 columns: filters | results grid | sticky map.
 * Cards and pins are hover-linked; the grid re-flows with a FLIP layout animation when filters change.
 * Mobile: sticky bottom bar with Filters / Map / WhatsApp; map opens full-screen.
 */
export function ListingsExplorer({ initial, preset = {}, lockSociety = false }: { initial: Filters; preset?: Partial<Filters>; lockSociety?: boolean }) {
  const [filters, setFilters] = useState<Filters>(initial);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [drawer, setDrawer] = useState<null | "filters" | "map">(null);
  const isXl = useMediaQuery("(min-width: 1280px)");
  const first = useRef<string | null>(null);

  const results = useMemo(() => applyFilters(ALL, filters), [filters]);
  const update = useCallback((p: Partial<Filters>) => setFilters((f) => ({ ...f, ...p })), []);
  const reset = useCallback(() => setFilters({ ...DEFAULT_FILTERS, ...preset, sort: filters.sort }), [preset, filters.sort]);

  // Keep the URL shareable (no navigation / re-render) and fire a debounced search event.
  useEffect(() => {
    const q = filtersToQuery(lockSociety ? { ...filters, society: "" } : filters);
    if (first.current === null) first.current = q; // remember the initial state, don't rewrite the URL on load
    if (q === first.current) return;
    window.history.replaceState(null, "", window.location.pathname + q);
    const t = setTimeout(() => track("search", { source: "listing_filters", query: q, results: results.length }), 700);
    return () => clearTimeout(t);
  }, [filters, lockSociety, results.length]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(null);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [drawer]);

  const place = societies.find((s) => s.slug === filters.society)?.name ?? "Islamabad";
  const purposeText = filters.purposes.length === 1 ? (filters.purposes[0] === "sale" ? " for Sale" : " for Rent") : "";
  const count = activeFilterCount(filters, preset);

  const selectFromMap = (id: string) => {
    setActiveId(id);
    document.getElementById(`card-${id}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <div className="mx-auto max-w-[1720px] px-4 pb-28 pt-6 lg:px-6 lg:pb-16">
      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)_minmax(380px,36%)]">
        {/* LEFT: filters */}
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-[92px] max-h-[calc(100vh-108px)] overflow-y-auto rounded-card bg-white p-5 shadow-card [scrollbar-width:thin]">
            <FilterPanel filters={filters} onChange={update} onReset={reset} lockSociety={lockSociety} />
          </div>
        </aside>

        {/* CENTRE: results */}
        <section aria-labelledby="results-h" className="min-w-0">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[12px] font-medium text-navy/50">Home / Properties{filters.society ? ` / ${place}` : ""}</p>
              <h1 id="results-h" className="mt-1 text-2xl md:text-[2rem]" aria-live="polite">
                <span className="text-bronze">{results.length}</span>{" "}
                Properties{purposeText} in <em className="em">{place}</em>
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="sr-only">Sort by</label>
              <div className="relative">
                <select id="sort" value={filters.sort} onChange={(e) => update({ sort: e.target.value as SortKey })} className="input appearance-none py-2.5 pr-9 text-[13px] font-semibold">
                  {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
                <Icon name="chevronDown" size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-navy/40" />
              </div>
              <button type="button" onClick={() => setDrawer("map")} className="btn-outline hidden py-2.5 lg:inline-flex xl:hidden">
                <Icon name="map" size={16} /> Map
              </button>
            </div>
          </div>

          {count > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2 text-[12.5px] text-navy/60">
              <span>{count} filter{count > 1 ? "s" : ""} applied</span>
              <button type="button" onClick={reset} className="chip">
                <Icon name="x" size={12} /> Clear
              </button>
            </div>
          )}

          <LayoutGroup>
            <motion.ul layout className="mt-6 grid gap-5 sm:grid-cols-2" aria-label="Property results">
              <AnimatePresence mode="popLayout" initial={false}>
                {results.map((l, i) => (
                  <motion.li
                    key={l.id}
                    id={`card-${l.id}`}
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
                    transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  >
                    <ListingCard listing={l} active={activeId === l.id} onHover={setActiveId} priority={i < 2} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </LayoutGroup>

          {results.length === 0 && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-card border border-dashed border-navy/20 bg-white p-10 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ivory text-bronze"><Icon name="search" size={24} /></span>
              <h2 className="mt-4 text-xl">No properties match these filters</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-navy/60">Try widening your budget or area — or tell us what you need and we&apos;ll search our off-market inventory for you.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={reset} className="btn-outline">Reset filters</button>
                <a href={waLink(`Hi Kharal's, I'm looking for a property in ${place}. Can you help?`)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { source: "listings_empty" })} className="btn-wa">
                  <Icon name="whatsapp" size={18} /> Ask on WhatsApp
                </a>
              </div>
            </motion.div>
          )}
          <p className="mt-8 text-center text-[11.5px] text-navy/45">Sample listings for demonstration — prices, photos and locations are placeholders.</p>
        </section>

        {/* RIGHT: sticky map (desktop xl+) */}
        <aside className="hidden xl:block" aria-label="Map">
          <div className="sticky top-[92px] h-[calc(100vh-108px)] overflow-hidden rounded-card bg-white shadow-card">
            {isXl && <DynamicMap listings={results} activeId={activeId} onHover={setActiveId} onSelect={selectFromMap} />}
          </div>
        </aside>
      </div>

      {/* MOBILE sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-[950] border-t border-line bg-white/95 px-3 pb-[max(env(safe-area-inset-bottom),10px)] pt-2.5 backdrop-blur lg:hidden">
        <div className="grid grid-cols-3 gap-2">
          <button type="button" onClick={() => setDrawer("filters")} className="btn-outline relative px-2 py-3 text-[13px]">
            <Icon name="filter" size={16} /> Filters
            {count > 0 && <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-bronze text-[10px] text-white">{count}</span>}
          </button>
          <button type="button" onClick={() => setDrawer("map")} className="btn-navy px-2 py-3 text-[13px]">
            <Icon name="map" size={16} /> Map
          </button>
          <a href={waLink(`Hi Kharal's, I'm browsing properties in ${place}.`)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { source: "listings_mobile_bar" })} className="btn-wa px-2 py-3 text-[13px]">
            <Icon name="whatsapp" size={16} /> WhatsApp
          </a>
        </div>
      </div>

      {/* Filters drawer (mobile / tablet) */}
      <AnimatePresence>
        {drawer === "filters" && (
          <motion.div className="fixed inset-0 z-[1100] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" aria-label="Close filters" className="absolute inset-0 bg-navy/50" onClick={() => setDrawer(null)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 34 }}
              className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col rounded-t-[22px] bg-white"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <span className="mx-auto h-1 w-10 rounded-full bg-line" aria-hidden="true" />
                <button type="button" onClick={() => setDrawer(null)} aria-label="Close" className="absolute right-4 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ivory">
                  <Icon name="x" size={18} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-5">
                <FilterPanel filters={filters} onChange={update} onReset={reset} lockSociety={lockSociety} />
              </div>
              <div className="border-t border-line p-4">
                <button type="button" onClick={() => setDrawer(null)} className="btn-navy w-full py-3.5">
                  Show {results.length} properties
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-screen map toggle (mobile / tablet / lg) */}
      <AnimatePresence>
        {drawer === "map" && (
          <motion.div role="dialog" aria-modal="true" aria-label="Map view" className="fixed inset-0 z-[1100] flex flex-col bg-white xl:hidden" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}>
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <p className="text-sm font-semibold">{results.length} properties in {place}</p>
              <button type="button" onClick={() => setDrawer(null)} className="btn-navy px-4 py-2 text-[13px]">
                <Icon name="list" size={16} /> List view
              </button>
            </div>
            <div className="relative flex-1">
              <DynamicMap listings={results} activeId={activeId} onHover={setActiveId} onSelect={setActiveId} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
