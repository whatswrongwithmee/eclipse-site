"use client";

import { useEffect, useState } from "react";

const KEY = "eclipse.watchlist";

function read(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}
function write(list: string[]) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {}
}

/** A tiny localStorage-backed watchlist of market slugs. */
export function useWatchlist() {
  const [slugs, setSlugs] = useState<string[]>([]);

  useEffect(() => { setSlugs(read()); }, []);

  // Cross-tab sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => { if (e.key === KEY) setSlugs(read()); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggle = (slug: string) => {
    setSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      write(next);
      return next;
    });
  };
  const has = (slug: string) => slugs.includes(slug);

  return { slugs, toggle, has };
}
