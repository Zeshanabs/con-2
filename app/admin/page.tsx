"use client";
/**
 * SIMPLE CLIENT-SIDE ADMIN (no backend).
 * - Edits are saved in this browser's localStorage only.
 * - Click "Export JSON" and replace /data/listings.json with the downloaded file, then rebuild/redeploy
 *   to publish changes. For multi-user editing, move listings to a CMS (Sanity / Strapi).
 */
import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import seed from "@/data/listings.json";
import type { Listing, PropertyType } from "@/lib/types";
import { societies, TYPE_SINGULAR } from "@/lib/data";
import { priceLabel } from "@/lib/format";
import { Icon } from "@/components/Icon";

const KEY = "kv_admin_listings";
const SEED = seed.listings as Listing[];

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80);

function blank(): Listing {
  const s = societies[0];
  return {
    id: `KV-${Math.floor(2000 + Math.random() * 7000)}`,
    slug: "",
    title: "",
    purpose: "sale",
    type: "house",
    city: "Islamabad",
    citySlug: "islamabad",
    society: s.name,
    societySlug: s.slug,
    address: "",
    price: 0,
    areaMarla: 10,
    areaLabel: "10 Marla",
    sqft: 2250,
    beds: 0,
    baths: 0,
    lat: s.lat,
    lng: s.lng,
    verified: false,
    featured: false,
    status: "available",
    postedAt: new Date().toISOString().slice(0, 10),
    images: [],
    description: "",
    amenities: [],
  };
}

export default function AdminPage() {
  const [items, setItems] = useState<Listing[]>([]);
  const [editing, setEditing] = useState<Listing | null>(null);
  const [q, setQ] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      setItems(saved ? JSON.parse(saved) : SEED);
    } catch {
      setItems(SEED);
    }
  }, []);

  const persist = (next: Listing[], msg: string) => {
    setItems(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      setToast(msg);
    } catch {
      setToast("Saved in memory only — browser storage is full (large uploaded photos?)");
    }
    setTimeout(() => setToast(""), 2600);
  };

  const filtered = useMemo(() => items.filter((l) => (l.title + l.society + l.id).toLowerCase().includes(q.toLowerCase())), [items, q]);

  function save(l: Listing) {
    const fixed = { ...l, slug: l.slug || slugify(l.title) };
    const exists = items.some((x) => x.id === fixed.id);
    persist(exists ? items.map((x) => (x.id === fixed.id ? fixed : x)) : [fixed, ...items], exists ? "Listing updated" : "Listing added");
    setEditing(null);
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify({ _note: seed._note, listings: items }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "listings.json";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function importJson(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    f.text().then((t) => {
      try {
        const data = JSON.parse(t);
        const arr = Array.isArray(data) ? data : data.listings;
        if (!Array.isArray(arr)) throw new Error();
        persist(arr, `Imported ${arr.length} listings`);
      } catch {
        setToast("That file is not a valid listings JSON");
      }
    });
    e.target.value = "";
  }

  return (
    <div className="container py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="mt-2 text-3xl">Listings manager</h1>
          <p className="mt-2 max-w-2xl text-sm text-navy/60">
            Changes are stored in this browser only. Use <strong>Export JSON</strong> and replace <code className="rounded bg-white px-1">data/listings.json</code>, then rebuild to publish. No login — do not deploy this page publicly without protection.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setEditing(blank())} className="btn-navy"><Icon name="plus" size={16} /> Add listing</button>
          <button type="button" onClick={exportJson} className="btn-bronze"><Icon name="download" size={16} /> Export JSON</button>
          <label className="btn-outline cursor-pointer focus-within:ring-2 focus-within:ring-bronze">
            <Icon name="upload" size={16} /> Import
            <input type="file" accept="application/json" onChange={importJson} className="sr-only" />
          </label>
          <button type="button" onClick={() => confirm("Discard local changes and reload the original data?") && persist(SEED, "Reset to data/listings.json")} className="btn-outline">Reset</button>
        </div>
      </div>

      <div className="mt-8 flex items-center gap-3">
        <label htmlFor="admin-search" className="sr-only">Search listings</label>
        <input id="admin-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by title, society or ref…" className="input max-w-md" />
        <span className="text-sm text-navy/55">{filtered.length} of {items.length}</span>
      </div>

      <div className="mt-5 overflow-x-auto rounded-card bg-white shadow-card">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-navy text-[11px] uppercase tracking-wider text-white/80">
            <tr>
              <th className="px-4 py-3">Photo</th>
              <th className="px-4 py-3">Listing</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Featured</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filtered.map((l) => (
              <tr key={l.id} className="hover:bg-ivory-50">
                <td className="px-4 py-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {l.images[0] ? <img src={l.images[0]} alt="" className="h-12 w-16 rounded object-cover" /> : <span className="block h-12 w-16 rounded bg-ivory" />}
                </td>
                <td className="px-4 py-3">
                  <p className="font-semibold">{l.title || "(untitled)"}</p>
                  <p className="text-[12px] text-navy/55">{l.id} · {l.society} · {TYPE_SINGULAR[l.type]}</p>
                </td>
                <td className="whitespace-nowrap px-4 py-3 font-semibold">{priceLabel(l.price, l.purpose)}</td>
                <td className="px-4 py-3">
                  <button type="button" onClick={() => persist(items.map((x) => (x.id === l.id ? { ...x, status: x.status === "sold" ? "available" : "sold" } : x)), "Status updated")} className={`chip ${l.status === "sold" ? "chip-active" : ""}`}>
                    {l.status === "sold" ? "Sold" : "Available"}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <input type="checkbox" aria-label={`Featured: ${l.title}`} checked={l.featured} onChange={() => persist(items.map((x) => (x.id === l.id ? { ...x, featured: !x.featured } : x)), "Featured updated")} className="h-4 w-4 accent-navy" />
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setEditing(l)} className="btn-outline px-3 py-2" aria-label={`Edit ${l.title}`}><Icon name="edit" size={15} /></button>
                    <button type="button" onClick={() => confirm(`Remove "${l.title}"?`) && persist(items.filter((x) => x.id !== l.id), "Listing removed")} className="btn-outline px-3 py-2 hover:border-red-500 hover:text-red-600" aria-label={`Delete ${l.title}`}><Icon name="trash" size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AnimatePresence>{editing && <Editor key={editing.id} initial={editing} onCancel={() => setEditing(null)} onSave={save} />}</AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div role="status" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="fixed bottom-6 left-1/2 z-[1300] -translate-x-1/2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white shadow-lift">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Editor({ initial, onSave, onCancel }: { initial: Listing; onSave: (l: Listing) => void; onCancel: () => void }) {
  const [l, setL] = useState<Listing>(initial);
  const set = <K extends keyof Listing>(k: K, v: Listing[K]) => setL((x) => ({ ...x, [k]: v }));

  function onSociety(slug: string) {
    const s = societies.find((x) => x.slug === slug)!;
    setL((x) => ({ ...x, societySlug: s.slug, society: s.name, lat: s.lat, lng: s.lng }));
  }
  function onUpload(e: ChangeEvent<HTMLInputElement>) {
    Array.from(e.target.files ?? []).forEach((file) => {
      const r = new FileReader();
      r.onload = () => setL((x) => ({ ...x, images: [...x.images, String(r.result)] }));
      r.readAsDataURL(file);
    });
    e.target.value = "";
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    onSave(l);
  }

  const F = "grid gap-1.5";
  return (
    <motion.div className="fixed inset-0 z-[1250] flex justify-end bg-navy/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.form onSubmit={submit} role="dialog" aria-modal="true" aria-label="Edit listing" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 300, damping: 34 }} className="flex h-full w-full max-w-2xl flex-col bg-ivory">
        <div className="flex items-center justify-between border-b border-line bg-white px-6 py-4">
          <h2 className="text-xl">{initial.title ? "Edit listing" : "New listing"}</h2>
          <button type="button" onClick={onCancel} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory"><Icon name="x" /></button>
        </div>
        <div className="grid flex-1 gap-4 overflow-y-auto p-6 sm:grid-cols-2">
          <div className={`${F} sm:col-span-2`}><label className="label" htmlFor="a-title">Title</label><input id="a-title" required className="input" value={l.title} onChange={(e) => set("title", e.target.value)} /></div>
          <div className={`${F} sm:col-span-2`}><label className="label" htmlFor="a-slug">URL slug (auto if empty)</label><input id="a-slug" className="input" value={l.slug} placeholder={slugify(l.title)} onChange={(e) => set("slug", slugify(e.target.value))} /></div>
          <div className={F}><label className="label" htmlFor="a-purpose">Purpose</label><select id="a-purpose" className="input" value={l.purpose} onChange={(e) => set("purpose", e.target.value as Listing["purpose"])}><option value="sale">Sale</option><option value="rent">Rent</option></select></div>
          <div className={F}><label className="label" htmlFor="a-type">Type</label><select id="a-type" className="input" value={l.type} onChange={(e) => set("type", e.target.value as PropertyType)}>{Object.entries(TYPE_SINGULAR).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
          <div className={F}><label className="label" htmlFor="a-soc">Society</label><select id="a-soc" className="input" value={l.societySlug} onChange={(e) => onSociety(e.target.value)}>{societies.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}</select></div>
          <div className={F}><label className="label" htmlFor="a-addr">Address</label><input id="a-addr" className="input" value={l.address} onChange={(e) => set("address", e.target.value)} /></div>
          <div className={F}><label className="label" htmlFor="a-price">Price (PKR{l.purpose === "rent" ? " / month" : ""})</label><input id="a-price" type="number" min={0} required className="input" value={l.price} onChange={(e) => set("price", Number(e.target.value))} /></div>
          <div className={F}><label className="label" htmlFor="a-alabel">Area label</label><input id="a-alabel" className="input" value={l.areaLabel} onChange={(e) => set("areaLabel", e.target.value)} /></div>
          <div className={F}><label className="label" htmlFor="a-marla">Area (Marla)</label><input id="a-marla" type="number" min={0} className="input" value={l.areaMarla} onChange={(e) => set("areaMarla", Number(e.target.value))} /></div>
          <div className={F}><label className="label" htmlFor="a-sqft">Covered sq ft</label><input id="a-sqft" type="number" min={0} className="input" value={l.sqft} onChange={(e) => set("sqft", Number(e.target.value))} /></div>
          <div className={F}><label className="label" htmlFor="a-beds">Beds</label><input id="a-beds" type="number" min={0} className="input" value={l.beds} onChange={(e) => set("beds", Number(e.target.value))} /></div>
          <div className={F}><label className="label" htmlFor="a-baths">Baths</label><input id="a-baths" type="number" min={0} className="input" value={l.baths} onChange={(e) => set("baths", Number(e.target.value))} /></div>
          <div className={F}><label className="label" htmlFor="a-lat">Latitude</label><input id="a-lat" type="number" step="0.00001" className="input" value={l.lat} onChange={(e) => set("lat", Number(e.target.value))} /></div>
          <div className={F}><label className="label" htmlFor="a-lng">Longitude</label><input id="a-lng" type="number" step="0.00001" className="input" value={l.lng} onChange={(e) => set("lng", Number(e.target.value))} /></div>
          <div className="flex flex-wrap gap-5 sm:col-span-2">
            {(["verified", "featured"] as const).map((k) => (
              <label key={k} className="flex items-center gap-2 text-sm font-semibold capitalize"><input type="checkbox" checked={l[k]} onChange={(e) => set(k, e.target.checked)} className="h-4 w-4 accent-navy" /> {k}</label>
            ))}
            <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={l.status === "sold"} onChange={(e) => set("status", e.target.checked ? "sold" : "available")} className="h-4 w-4 accent-navy" /> Sold</label>
          </div>
          <div className={`${F} sm:col-span-2`}><label className="label" htmlFor="a-desc">Description</label><textarea id="a-desc" rows={4} className="input" value={l.description} onChange={(e) => set("description", e.target.value)} /></div>
          <div className={`${F} sm:col-span-2`}><label className="label" htmlFor="a-am">Amenities (one per line)</label><textarea id="a-am" rows={3} className="input" value={l.amenities.join("\n")} onChange={(e) => set("amenities", e.target.value.split("\n").filter(Boolean))} /></div>
          <div className={`${F} sm:col-span-2`}>
            <label className="label" htmlFor="a-img">Photo URLs (one per line)</label>
            <textarea id="a-img" rows={3} className="input font-mono text-[11px]" value={l.images.filter((s) => !s.startsWith("data:")).join("\n")} onChange={(e) => set("images", [...e.target.value.split("\n").filter(Boolean), ...l.images.filter((s) => s.startsWith("data:"))])} />
            <label className="btn-outline mt-1 w-fit cursor-pointer focus-within:ring-2 focus-within:ring-bronze"><Icon name="upload" size={16} /> Upload photos<input type="file" accept="image/*" multiple onChange={onUpload} className="sr-only" /></label>
            <p className="text-[11.5px] text-navy/50">Uploaded photos are embedded in the export. For production, host photos (e.g. a CDN / CMS) and paste URLs — remote hosts must be allowed in next.config.mjs.</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {l.images.map((src, i) => (
                <div key={i} className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-16 w-24 rounded object-cover" />
                  <button type="button" aria-label="Remove photo" onClick={() => set("images", l.images.filter((_, j) => j !== i))} className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-navy text-white"><Icon name="x" size={12} /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t border-line bg-white px-6 py-4">
          <button type="button" onClick={onCancel} className="btn-outline">Cancel</button>
          <button type="submit" className="btn-navy"><Icon name="check" size={16} /> Save listing</button>
        </div>
      </motion.form>
    </motion.div>
  );
}
