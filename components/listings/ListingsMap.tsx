"use client";
/**
 * Leaflet map with navy price pins (active pin = bronze). OpenStreetMap tiles, no API key.
 * Always load this through next/dynamic with { ssr: false } — Leaflet needs `window`.
 */
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, useMap, ZoomControl } from "react-leaflet";
import type { Listing } from "@/lib/types";
import { priceLabel } from "@/lib/format";
import { listingUrl } from "@/lib/data";

const ISLAMABAD: [number, number] = [33.66, 73.05];

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function Pins({ listings, activeId, onHover, onSelect, popups }: { listings: Listing[]; activeId: string | null; onHover?: (id: string | null) => void; onSelect?: (id: string) => void; popups: boolean }) {
  const map = useMap();
  const markers = useRef(new Map<string, L.Marker>());
  const hoverRef = useRef(onHover);
  const selectRef = useRef(onSelect);
  hoverRef.current = onHover;
  selectRef.current = onSelect;

  // (Re)build the pins whenever the result set changes — they drop in with a bounce.
  useEffect(() => {
    const layer = L.layerGroup().addTo(map);
    const next = new Map<string, L.Marker>();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    listings.forEach((l, i) => {
      const icon = L.divIcon({
        className: "kv-pin-wrap",
        iconSize: [0, 0],
        html: `<div class="kv-pin ${reduced ? "" : "drop"} ${l.status === "sold" ? "is-sold" : ""}" style="animation-delay:${Math.min(i, 20) * 50}ms"><span>${esc(l.status === "sold" ? "Sold" : priceLabel(l.price, l.purpose, true))}</span></div>`,
      });
      const m = L.marker([l.lat, l.lng], { icon, title: l.title, alt: l.title, riseOnHover: true, keyboard: true }).addTo(layer);
      m.on("mouseover", () => hoverRef.current?.(l.id));
      m.on("mouseout", () => hoverRef.current?.(null));
      m.on("click", () => selectRef.current?.(l.id));
      if (popups) {
        m.bindPopup(
          `<a href="${listingUrl(l)}" style="display:block;width:220px;color:#082B36;text-decoration:none">
             <img src="${esc(l.images[0].replace("w=1600", "w=480"))}" alt="" style="width:100%;height:120px;object-fit:cover;border-radius:8px" />
             <strong style="display:block;margin-top:8px;font-size:14px">${esc(priceLabel(l.price, l.purpose))}</strong>
             <span style="display:block;font-size:12px;line-height:1.35;margin-top:2px">${esc(l.title)}</span>
           </a>`,
          { closeButton: false, offset: [0, -34], maxWidth: 240 }
        );
      }
      next.set(l.id, m);
    });
    markers.current = next;
    if (listings.length === 1) map.setView([listings[0].lat, listings[0].lng], 14);
    else if (listings.length > 1) map.fitBounds(L.latLngBounds(listings.map((l) => [l.lat, l.lng] as [number, number])), { padding: [60, 60], maxZoom: 14 });
    return () => {
      layer.remove();
    };
  }, [listings, map, popups]);

  // Highlight the active pin (hover-linked with the cards).
  useEffect(() => {
    markers.current.forEach((m, id) => {
      const el = m.getElement()?.querySelector(".kv-pin");
      el?.classList.toggle("is-active", id === activeId);
      m.setZIndexOffset(id === activeId ? 1000 : 0);
    });
  }, [activeId, listings]);

  // Keep tiles correct when the container is resized (drawers, full-screen toggle).
  useEffect(() => {
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(map.getContainer());
    return () => ro.disconnect();
  }, [map]);

  return null;
}

export default function ListingsMap({
  listings,
  activeId = null,
  onHover,
  onSelect,
  popups = true,
  zoom = 11,
  className = "h-full w-full",
}: {
  listings: Listing[];
  activeId?: string | null;
  onHover?: (id: string | null) => void;
  onSelect?: (id: string) => void;
  popups?: boolean;
  zoom?: number;
  className?: string;
}) {
  return (
    <MapContainer center={listings[0] ? [listings[0].lat, listings[0].lng] : ISLAMABAD} zoom={zoom} scrollWheelZoom={false} zoomControl={false} className={className} aria-label="Map of property locations">
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <ZoomControl position="bottomright" />
      <Pins listings={listings} activeId={activeId} onHover={onHover} onSelect={onSelect} popups={popups} />
    </MapContainer>
  );
}
