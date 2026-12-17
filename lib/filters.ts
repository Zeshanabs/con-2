import type { Listing, PropertyType, Purpose } from "./types";

/** Price slider stops (PKR). The last stop means "no upper limit". */
export const PRICE_STEPS = [0, 25_000, 50_000, 100_000, 200_000, 500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000, 20_000_000, 30_000_000, 50_000_000, 75_000_000, 100_000_000, 150_000_000, 250_000_000];
export const MAX_IDX = PRICE_STEPS.length - 1;

export type AreaBucket = "any" | "5" | "10" | "kanal";
export const AREA_BUCKETS: { id: AreaBucket; label: string }[] = [
  { id: "any", label: "Any" },
  { id: "5", label: "5 Marla" },
  { id: "10", label: "10 Marla" },
  { id: "kanal", label: "1 Kanal+" },
];
export type SortKey = "newest" | "price-asc" | "price-desc" | "area-desc";
export const SORTS: { id: SortKey; label: string }[] = [
  { id: "newest", label: "Newest first" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "area-desc", label: "Largest area" },
];

export interface Filters {
  purposes: Purpose[];
  types: PropertyType[];
  price: [number, number]; // indexes into PRICE_STEPS
  area: AreaBucket;
  beds: number; // minimum, 0 = any
  society: string; // slug or ""
  sort: SortKey;
}

export const DEFAULT_FILTERS: Filters = { purposes: ["sale", "rent"], types: [], price: [0, MAX_IDX], area: "any", beds: 0, society: "", sort: "newest" };

const TYPES: PropertyType[] = ["house", "plot", "apartment", "commercial", "farmhouse"];

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export function parseFilters(sp: SP = {}, preset: Partial<Filters> = {}): Filters {
  const f: Filters = { ...DEFAULT_FILTERS, ...preset };
  const purpose = one(sp.purpose);
  if (purpose === "buy" || purpose === "sale") f.purposes = ["sale"];
  if (purpose === "rent") f.purposes = ["rent"];
  const type = one(sp.type);
  if (type) f.types = type.split(",").filter((t): t is PropertyType => TYPES.includes(t as PropertyType));
  const society = one(sp.society);
  if (society) f.society = society;
  const max = Number(one(sp.max));
  if (max > 0) {
    const idx = PRICE_STEPS.findIndex((s) => s >= max);
    f.price = [f.price[0], idx === -1 ? MAX_IDX : idx];
  }
  const min = Number(one(sp.min));
  if (min > 0) {
    let idx = 0;
    PRICE_STEPS.forEach((s, i) => { if (s <= min) idx = i; });
    f.price = [idx, f.price[1]];
  }
  const beds = Number(one(sp.beds));
  if (beds > 0) f.beds = Math.min(5, beds);
  const area = one(sp.area) as AreaBucket;
  if (AREA_BUCKETS.some((a) => a.id === area)) f.area = area;
  const sort = one(sp.sort) as SortKey;
  if (SORTS.some((s) => s.id === sort)) f.sort = sort;
  return f;
}

export function filtersToQuery(f: Filters): string {
  const p = new URLSearchParams();
  if (f.purposes.length === 1) p.set("purpose", f.purposes[0] === "sale" ? "buy" : "rent");
  if (f.types.length) p.set("type", f.types.join(","));
  if (f.society) p.set("society", f.society);
  if (f.price[0] > 0) p.set("min", String(PRICE_STEPS[f.price[0]]));
  if (f.price[1] < MAX_IDX) p.set("max", String(PRICE_STEPS[f.price[1]]));
  if (f.beds) p.set("beds", String(f.beds));
  if (f.area !== "any") p.set("area", f.area);
  if (f.sort !== "newest") p.set("sort", f.sort);
  const s = p.toString();
  return s ? `?${s}` : "";
}

function areaMatch(l: Listing, a: AreaBucket) {
  if (a === "any") return true;
  if (a === "5") return l.areaMarla <= 7;
  if (a === "10") return l.areaMarla > 7 && l.areaMarla < 20;
  return l.areaMarla >= 20;
}

export function applyFilters(all: Listing[], f: Filters): Listing[] {
  const lo = PRICE_STEPS[f.price[0]];
  const hi = f.price[1] >= MAX_IDX ? Infinity : PRICE_STEPS[f.price[1]];
  const res = all.filter(
    (l) =>
      (f.purposes.length === 0 || f.purposes.includes(l.purpose)) &&
      (f.types.length === 0 || f.types.includes(l.type)) &&
      l.price >= lo &&
      l.price <= hi &&
      areaMatch(l, f.area) &&
      (f.beds === 0 || l.beds >= f.beds) &&
      (!f.society || l.societySlug === f.society)
  );
  const sorted = [...res];
  switch (f.sort) {
    case "price-asc": sorted.sort((a, b) => a.price - b.price); break;
    case "price-desc": sorted.sort((a, b) => b.price - a.price); break;
    case "area-desc": sorted.sort((a, b) => b.areaMarla - a.areaMarla); break;
    default: sorted.sort((a, b) => b.postedAt.localeCompare(a.postedAt));
  }
  // sold listings always go last
  return sorted.sort((a, b) => Number(a.status === "sold") - Number(b.status === "sold"));
}

export function activeFilterCount(f: Filters, preset: Partial<Filters> = {}) {
  const base = { ...DEFAULT_FILTERS, ...preset };
  let n = 0;
  if (f.purposes.join() !== base.purposes.join()) n++;
  if (f.types.length) n++;
  if (f.price[0] !== 0 || f.price[1] !== MAX_IDX) n++;
  if (f.area !== "any") n++;
  if (f.beds) n++;
  if (f.society !== base.society) n++;
  return n;
}
