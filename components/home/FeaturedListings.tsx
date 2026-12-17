"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, LayoutGroup } from "framer-motion";
import { listings, projects } from "@/lib/data";
import { ListingCard } from "../ListingCard";
import { ProjectCard } from "../ProjectCard";
import { Icon } from "../Icon";

const TABS = [
  { id: "sale", label: "For Sale" },
  { id: "rent", label: "For Rent" },
  { id: "projects", label: "New Projects" },
] as const;
type TabId = (typeof TABS)[number]["id"];

export function FeaturedListings() {
  const [tab, setTab] = useState<TabId>("sale");
  const items = useMemo(() => {
    if (tab === "projects") return [];
    const pool = listings.filter((l) => l.purpose === tab && l.status !== "sold");
    return [...pool.filter((l) => l.featured), ...pool.filter((l) => !l.featured)].slice(0, 6);
  }, [tab]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <LayoutGroup id="featured-tabs">
          <div role="tablist" aria-label="Featured listings" className="flex gap-1 rounded-full bg-white p-1 shadow-card">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                aria-controls="featured-panel"
                onClick={() => setTab(t.id)}
                className={`relative rounded-full px-4 py-2 text-[13px] font-semibold transition-colors sm:px-5 ${tab === t.id ? "text-white" : "text-navy/65 hover:text-navy"}`}
              >
                {tab === t.id && <motion.span layoutId="featured-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
        <Link href={tab === "projects" ? "/new-projects" : tab === "rent" ? "/rent" : "/buy"} className="flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-bronze">
          View all <Icon name="arrowRight" size={16} />
        </Link>
      </div>

      <div id="featured-panel" role="tabpanel">
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tab === "projects"
              ? projects.slice(0, 3).map((p) => <ProjectCard key={p.slug} project={p} />)
              : items.map((l, i) => (
                  <motion.div key={l.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                    <ListingCard listing={l} />
                  </motion.div>
                ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
