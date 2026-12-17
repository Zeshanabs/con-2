"use client";
import { useCallback, useEffect, useState } from "react";
const KEY = "kv_saved_listings";
/** Saved (hearted) listings, stored in localStorage and synced across components. */
export function useSaved() {
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => {
    const read = () => {
      try { setSaved(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { setSaved([]); }
    };
    read();
    window.addEventListener("kv-saved", read);
    window.addEventListener("storage", read);
    return () => { window.removeEventListener("kv-saved", read); window.removeEventListener("storage", read); };
  }, []);
  const toggle = useCallback((id: string) => {
    let cur: string[] = [];
    try { cur = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch {}
    const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("kv-saved"));
  }, []);
  return { saved, toggle, isSaved: (id: string) => saved.includes(id) };
}
