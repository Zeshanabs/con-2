"use client";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "../Icon";
import { societies, construction } from "@/lib/data";
import { formatPKR } from "@/lib/format";
import { track } from "@/lib/analytics";

const TABS = ["Buy", "Rent", "Plots", "New Projects", "Build My Home"] as const;
type Tab = (typeof TABS)[number];

// Budget options (max price in PKR). Edit freely.
const BUDGETS: Record<"sale" | "rent", { label: string; value: number }[]> = {
  sale: [
    { label: "Up to 50 Lac", value: 5_000_000 },
    { label: "Up to 1 Crore", value: 10_000_000 },
    { label: "Up to 2 Crore", value: 20_000_000 },
    { label: "Up to 5 Crore", value: 50_000_000 },
    { label: "Up to 10 Crore", value: 100_000_000 },
    { label: "10 Crore +", value: 0 },
  ],
  rent: [
    { label: "Up to 60,000 / mo", value: 60_000 },
    { label: "Up to 1 Lac / mo", value: 100_000 },
    { label: "Up to 2 Lac / mo", value: 200_000 },
    { label: "Up to 5 Lac / mo", value: 500_000 },
    { label: "5 Lac + / mo", value: 0 },
  ],
};

export function HeroSearch() {
  const router = useRouter();
  const uid = useId();
  const [tab, setTab] = useState<Tab>("Buy");
  const [estimate, setEstimate] = useState<null | { total: number; href: string }>(null);

  const purpose = tab === "Rent" ? "rent" : "sale";
  const typeOptions: [string, string][] =
    tab === "Plots"
      ? [["plot", "Residential plot"], ["commercial", "Commercial plot"]]
      : tab === "New Projects"
        ? [["apartment", "Apartments"], ["house", "Villas"], ["commercial", "Shops & offices"], ["plot", "Farm plots"]]
        : [["house", "House"], ["apartment", "Apartment"], ["plot", "Plot"], ["commercial", "Commercial"], ["farmhouse", "Farmhouse"]];

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (tab === "Build My Home") {
      const size = construction.plotSizes.find((p) => p.label === fd.get("size")) ?? construction.plotSizes[2];
      const floors = Number(fd.get("floors") || 2);
      const finish = String(fd.get("finish") || "standard");
      const rate = construction.finishLevels.find((f) => f.id === finish)?.rate ?? 5600;
      const area = size.sqftPerFloor * floors;
      track("search", { tab, size: size.label, floors, finish });
      setEstimate({ total: area * rate, href: `/construction?area=${area}&finish=${finish}#calculator` });
      return;
    }
    const society = String(fd.get("location") || "");
    const type = String(fd.get("type") || "");
    const budget = String(fd.get("budget") || "");
    track("search", { tab, society, type, budget });
    if (tab === "New Projects") {
      router.push("/new-projects");
      return;
    }
    const params = new URLSearchParams();
    params.set("purpose", purpose === "rent" ? "rent" : "buy");
    if (type) params.set("type", type);
    else if (tab === "Plots") params.set("type", "plot");
    if (society) params.set("society", society);
    if (budget && budget !== "0") params.set("max", budget);
    router.push(`/properties?${params.toString()}`);
  }

  return (
    <div className="rounded-[18px] bg-white p-3 shadow-soft sm:p-4">
      <div role="tablist" aria-label="Search type" className="relative flex gap-1 overflow-x-auto rounded-full bg-ivory p-1 [scrollbar-width:none]">
        {TABS.map((t) => (
          <button
            key={t}
            role="tab"
            type="button"
            aria-selected={tab === t}
            onClick={() => {
              setTab(t);
              setEstimate(null);
            }}
            className={`relative z-10 shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-colors sm:px-4 ${tab === t ? "text-white" : "text-navy/70 hover:text-navy"}`}
          >
            {tab === t && <motion.span layoutId="search-pill" className="absolute inset-0 -z-10 rounded-full bg-navy" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            {t === "Build My Home" && <Icon name="hammer" size={13} className="mr-1 inline -translate-y-px" />}
            {t}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="mt-3" aria-label={`${tab} search`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab === "Build My Home" ? "build" : "search"}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="grid gap-2 sm:grid-cols-3 2xl:grid-cols-[1.25fr_1fr_1fr_auto]"
          >
            {tab === "Build My Home" ? (
              <>
                <Field id={`${uid}-size`} label="Plot size">
                  <select id={`${uid}-size`} name="size" defaultValue="10 Marla" className="field-select">
                    {construction.plotSizes.map((p) => (
                      <option key={p.label}>{p.label}</option>
                    ))}
                  </select>
                </Field>
                <Field id={`${uid}-floors`} label="Floors">
                  <select id={`${uid}-floors`} name="floors" defaultValue="2" className="field-select">
                    <option value="1">Single storey</option>
                    <option value="2">Double storey</option>
                    <option value="3">Triple storey</option>
                  </select>
                </Field>
                <Field id={`${uid}-finish`} label="Finish level">
                  <select id={`${uid}-finish`} name="finish" defaultValue="standard" className="field-select">
                    {construction.finishLevels.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </Field>
                <button type="submit" className="btn-bronze h-full min-h-[52px] px-6 sm:col-span-3 2xl:col-span-1">
                  <Icon name="calculator" size={18} /> Get Estimate
                </button>
              </>
            ) : (
              <>
                <Field id={`${uid}-loc`} label="Location">
                  <select id={`${uid}-loc`} name="location" defaultValue="" className="field-select">
                    <option value="">All Islamabad</option>
                    {societies.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field id={`${uid}-type`} label="Type">
                  <select id={`${uid}-type`} name="type" defaultValue="" className="field-select" key={tab}>
                    <option value="">Any type</option>
                    {typeOptions.map(([v, l]) => (
                      <option key={v + l} value={v}>
                        {l}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field id={`${uid}-budget`} label="Budget">
                  <select id={`${uid}-budget`} name="budget" defaultValue="" className="field-select" key={purpose}>
                    <option value="">Any budget</option>
                    {BUDGETS[purpose].map((b) => (
                      <option key={b.label} value={b.value}>
                        {b.label}
                      </option>
                    ))}
                  </select>
                </Field>
                <button type="submit" className="btn-bronze h-full min-h-[52px] px-7 sm:col-span-3 2xl:col-span-1">
                  <Icon name="search" size={18} /> Search
                </button>
              </>
            )}
          </motion.div>
        </AnimatePresence>
        <AnimatePresence>
          {estimate && tab === "Build My Home" && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-soft bg-ivory px-4 py-3" role="status">
                <p className="text-sm text-navy/70">
                  Estimated build cost <strong className="ml-1 font-serif text-xl text-navy">{formatPKR(estimate.total)}</strong>*
                </p>
                <Link href={estimate.href} className="flex items-center gap-1 text-sm font-semibold text-bronze hover:underline">
                  Full breakdown <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="relative rounded-soft border border-line px-3.5 pb-2 pt-2 transition focus-within:border-bronze focus-within:ring-2 focus-within:ring-bronze/20">
      <label htmlFor={id} className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-navy/50">
        {label}
      </label>
      {children}
      <Icon name="chevronDown" size={16} className="pointer-events-none absolute bottom-3 right-3 text-navy/40" />
    </div>
  );
}
