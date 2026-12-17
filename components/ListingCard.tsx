"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Listing } from "@/lib/types";
import { priceLabel } from "@/lib/format";
import { listingUrl, TYPE_SINGULAR } from "@/lib/data";
import { useSaved } from "@/lib/useSaved";
import { track } from "@/lib/analytics";
import { Icon } from "./Icon";

export function ListingCard({ listing: l, active = false, onHover, priority = false, compact = false }: { listing: Listing; active?: boolean; onHover?: (id: string | null) => void; priority?: boolean; compact?: boolean }) {
  const { isSaved, toggle } = useSaved();
  const saved = isSaved(l.id);
  const href = listingUrl(l);
  return (
    <article
      onMouseEnter={() => onHover?.(l.id)}
      onMouseLeave={() => onHover?.(null)}
      onFocus={() => onHover?.(l.id)}
      onBlur={() => onHover?.(null)}
      className={`group relative flex h-full flex-col overflow-hidden rounded-card bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-soft ${active ? "-translate-y-1.5 shadow-soft ring-2 ring-bronze" : ""}`}
    >
      <div className={`relative overflow-hidden ${compact ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <Image
          src={l.images[0]}
          alt={l.title}
          fill
          priority={priority}
          sizes="(min-width:1280px) 360px, (min-width:768px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <div className="flex flex-wrap gap-1.5">
            {l.verified && (
              <span className="pill bg-white/95 text-[10px] text-navy shadow-card">
                <Icon name="shield" size={13} className="text-bronze" /> Verified
              </span>
            )}
            <span className={`pill text-[10px] ${l.purpose === "rent" ? "bg-bronze text-white" : "bg-navy text-white"}`}>{l.purpose === "rent" ? "For rent" : "For sale"}</span>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.8 }}
            onClick={(e) => {
              e.preventDefault();
              toggle(l.id);
              track("save_listing", { id: l.id, saved: !saved });
            }}
            aria-pressed={saved}
            aria-label={saved ? `Remove ${l.title} from saved` : `Save ${l.title}`}
            className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-navy shadow-card transition hover:text-bronze"
          >
            <Icon name="heart" size={18} className={saved ? "fill-bronze text-bronze" : ""} />
          </motion.button>
        </div>
        {l.status === "sold" && (
          <div className="absolute inset-0 flex items-center justify-center bg-navy/45">
            <span className="pill bg-white px-4 py-2 text-xs text-navy">Sold</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4 md:p-5">
        <p className="text-lg font-bold tracking-tight text-navy">{priceLabel(l.price, l.purpose)}</p>
        <h3 className="mt-1.5 line-clamp-2 font-sans text-[14.5px] font-semibold leading-snug text-navy">
          <Link href={href} className="after:absolute after:inset-0 focus:outline-none focus-visible:after:rounded-card focus-visible:after:ring-2 focus-visible:after:ring-bronze">
            {l.title}
          </Link>
        </h3>
        <p className="mb-4 mt-1.5 flex items-center gap-1 text-[12.5px] text-navy/60">
          <Icon name="pin" size={14} /> {l.society}, {l.city}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-3.5 text-[12.5px] text-navy/75">
          <span className="sr-only">{TYPE_SINGULAR[l.type]}.</span>
          {l.beds > 0 && (
            <span className="flex items-center gap-1.5"><Icon name="bed" size={15} className="text-bronze" />{l.beds} {l.beds === 1 ? "Bed" : "Beds"}</span>
          )}
          {l.baths > 0 && (
            <span className="flex items-center gap-1.5"><Icon name="bath" size={15} className="text-bronze" />{l.baths} {l.baths === 1 ? "Bath" : "Baths"}</span>
          )}
          <span className="flex items-center gap-1.5"><Icon name="area" size={15} className="text-bronze" />{l.areaLabel}{l.beds > 0 && !l.areaLabel.includes("sq ft") ? ` · ${l.sqft.toLocaleString()} sq ft` : ""}</span>
        </div>
      </div>
    </article>
  );
}

export function ListingCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-card bg-white shadow-card" aria-hidden="true">
      <div className="skeleton aspect-[4/3]" />
      <div className="space-y-3 p-5">
        <div className="skeleton h-5 w-1/2 rounded" />
        <div className="skeleton h-4 w-5/6 rounded" />
        <div className="skeleton h-3 w-1/3 rounded" />
        <div className="skeleton mt-4 h-4 w-full rounded" />
      </div>
    </div>
  );
}
