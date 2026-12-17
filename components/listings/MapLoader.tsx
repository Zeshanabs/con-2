"use client";
import dynamic from "next/dynamic";

/** Client-only map (Leaflet touches `window`), with a skeleton while it loads. */
export const DynamicMap = dynamic(() => import("./ListingsMap"), {
  ssr: false,
  loading: () => (
    <div className="skeleton flex h-full w-full items-center justify-center" role="status">
      <span className="relative z-10 text-xs font-semibold uppercase tracking-widest text-navy/45">Loading map…</span>
    </div>
  ),
});
