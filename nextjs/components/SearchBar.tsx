"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { fmtVolume } from "@/lib/polymarket";

type Hit = {
  id: string;
  slug: string;
  question: string;
  category: string;
  yes: number;
  no: number;
  volume24h: number;
};

export function SearchBar() {
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!q.trim()) {
      setHits([]);
      return;
    }
    setLoading(true);
    const id = setTimeout(async () => {
      try {
        const r = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
        const data: Hit[] = await r.json();
        setHits(data);
      } finally {
        setLoading(false);
      }
    }, 220);
    return () => clearTimeout(id);
  }, [q]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  return (
    <div ref={wrapRef} className="justify-self-center w-full max-w-[420px] relative">
      <input
        type="text"
        placeholder="Search events..."
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        className="w-full bg-surface border border-line rounded-lg pl-[18px] pr-12 py-3 text-white text-[13px] outline-none focus:border-white/20 transition-colors placeholder:text-white/40"
      />
      <span
        className="absolute top-1/2 right-1.5 -translate-y-1/2 w-[30px] h-[30px] grid place-items-center text-white/55 bg-surface-2 rounded-md pointer-events-none"
        aria-hidden="true"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </span>

      {open && q.trim() && (
        <div className="absolute top-full mt-2 left-0 right-0 bg-[#0e0e10] border border-line-2 rounded-xl p-1.5 z-50 shadow-[0_18px_50px_rgba(0,0,0,0.55)] max-h-[420px] overflow-auto">
          {loading && hits.length === 0 ? (
            <div className="px-3 py-4 text-muted text-[13px]">Searching Polymarket…</div>
          ) : hits.length === 0 ? (
            <div className="px-3 py-4 text-muted text-[13px]">No markets match “{q}”.</div>
          ) : (
            hits.map((h) => (
              <Link
                key={h.id}
                href={`/market/${h.slug}`}
                onClick={() => setOpen(false)}
                className="grid grid-cols-[1fr_auto] gap-3 px-3 py-2.5 rounded-lg cursor-pointer hover:bg-white/5 transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-[10px] tracking-[0.14em] uppercase text-muted mb-[3px]">
                    {h.category}
                  </div>
                  <div className="text-[13px] font-medium leading-[1.3] truncate">{h.question}</div>
                  <div className="text-[11px] text-muted-2 mt-0.5">{fmtVolume(h.volume24h)} 24h vol.</div>
                </div>
                <div className="flex gap-1.5 text-[11.5px] tabular-nums self-center">
                  <span className="border border-line rounded-md px-2 py-1 text-success">
                    Yes {Math.round(h.yes * 100)}%
                  </span>
                  <span className="border border-line rounded-md px-2 py-1 text-danger">
                    No {Math.round(h.no * 100)}%
                  </span>
                </div>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
