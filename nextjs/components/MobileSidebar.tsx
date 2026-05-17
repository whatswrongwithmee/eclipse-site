"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/explore",   label: "Explore" },
  { href: "/watchlist", label: "Watchlist" },
  { href: "/bets",      label: "My Bets" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/referral",  label: "Refer" },
  { href: "/about",     label: "How it works" },
  { href: "/settings",  label: "Settings" },
];

export function MobileSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onEsc);
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="md:hidden fixed inset-0 z-[70] flex">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <aside className="relative w-[270px] max-w-[80%] h-full bg-surface border-r border-line p-4 flex flex-col gap-1.5 overflow-y-auto">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-[12px] tracking-[0.32em] font-medium">ECLIPSE</span>
          <button onClick={onClose} aria-label="Close" className="text-muted hover:text-white">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        {ITEMS.map((i) => (
          <Link
            key={i.href}
            href={i.href}
            onClick={onClose}
            className={`px-3.5 py-2.5 rounded-lg text-[14px] transition-colors ${
              pathname === i.href ? "bg-surface-2 text-white font-medium" : "text-white/80 hover:bg-white/[0.04] hover:text-white"
            }`}
          >
            {i.label}
          </Link>
        ))}
      </aside>
    </div>
  );
}
