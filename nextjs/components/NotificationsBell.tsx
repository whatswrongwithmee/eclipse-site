"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useNotifications, type Notification } from "@/hooks/useNotifications";

export function NotificationsBell() {
  const { list, unread, markAllRead, clear, push } = useNotifications();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  // Seed first-load demo notifications so the panel isn't empty.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const seeded = sessionStorage.getItem("eclipse.notifs.seeded");
    if (seeded || list.length > 0) return;
    sessionStorage.setItem("eclipse.notifs.seeded", "1");
    push({ kind: "info",  title: "Welcome to Eclipse",      body: "Star markets to follow them. Press ? for shortcuts.", href: "/explore" });
    push({ kind: "price", title: "BTC > $150k by 2026",      body: "Price moved 2.1% to 49% Yes.", href: "/explore" });
    push({ kind: "trade", title: "Demo trade simulated",     body: "Buy Yes 100 USDT @ 0.62 queued." });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    const onEsc = () => setOpen(false);
    document.addEventListener("click", onDoc);
    window.addEventListener("eclipse:escape", onEsc);
    return () => {
      document.removeEventListener("click", onDoc);
      window.removeEventListener("eclipse:escape", onEsc);
    };
  }, [open]);

  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); if (!open) markAllRead(); }}
        className="relative text-white/85 w-8 h-8 grid place-items-center hover:text-white"
        aria-label="Notifications"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9z" />
          <path d="M10 19a2 2 0 0 0 4 0" />
        </svg>
        {unread > 0 && (
          <span className="absolute top-0.5 right-0.5 min-w-[14px] h-[14px] rounded-full bg-success text-black text-[9px] font-semibold leading-[14px] text-center px-1 ring-2 ring-bg">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-[340px] bg-[#0e0e10] border border-line-2 rounded-xl shadow-[0_18px_50px_rgba(0,0,0,0.55)] z-50 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-line">
            <div className="text-[13.5px] font-medium">Notifications</div>
            {list.length > 0 && (
              <button onClick={clear} className="text-muted text-[11.5px] hover:text-white">Clear all</button>
            )}
          </div>
          {list.length === 0 ? (
            <div className="px-4 py-10 text-center text-muted text-[13px]">No notifications.</div>
          ) : (
            <div className="max-h-[420px] overflow-y-auto divide-y divide-line">
              {list.map((n) => <Row key={n.id} n={n} onClose={() => setOpen(false)} />)}
            </div>
          )}
          <div className="px-4 py-2.5 border-t border-line text-center">
            <Link href="/settings" onClick={() => setOpen(false)} className="text-muted text-[11.5px] hover:text-white">
              Notification settings
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ n, onClose }: { n: Notification; onClose: () => void }) {
  const tone =
    n.kind === "trade" ? "bg-success/15 text-success" :
    n.kind === "price" ? "bg-white/[0.08] text-white" :
    "bg-surface-2 text-muted";
  const content = (
    <div className={`grid grid-cols-[auto_1fr_auto] gap-3 items-start px-4 py-3 ${n.read ? "" : "bg-white/[0.02]"}`}>
      <span className={`text-[10px] tracking-[0.14em] uppercase ${tone} rounded px-1.5 py-0.5 mt-0.5`}>{n.kind}</span>
      <div className="min-w-0">
        <div className="text-[13px] font-medium truncate">{n.title}</div>
        {n.body && <div className="text-[12px] text-muted mt-0.5 line-clamp-2">{n.body}</div>}
      </div>
      <div className="text-[10.5px] text-muted-2 mt-1 tabular-nums">{relTime(n.ts)}</div>
    </div>
  );
  if (n.href) return <Link href={n.href} onClick={onClose} className="block hover:bg-white/[0.03] transition-colors">{content}</Link>;
  return <div>{content}</div>;
}

function relTime(ms: number): string {
  const diff = Math.max(0, Date.now() - ms);
  const s = Math.floor(diff / 1000);
  if (s < 60) return s + "s";
  const m = Math.floor(s / 60);
  if (m < 60) return m + "m";
  const h = Math.floor(m / 60);
  if (h < 24) return h + "h";
  return Math.floor(h / 24) + "d";
}
