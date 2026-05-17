"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { SearchBar } from "./SearchBar";
import { ConnectWalletButton } from "./ConnectWalletButton";
import { NotificationsBell } from "./NotificationsBell";
import { MobileSidebar } from "./MobileSidebar";

export function TopBar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="col-span-full grid grid-cols-[auto_1fr_auto] md:grid-cols-[248px_1fr_auto] items-center gap-3 md:gap-4 pt-1.5 pb-3.5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="md:hidden w-9 h-9 grid place-items-center border border-line rounded-lg text-white/85"
            aria-label="Open navigation"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <Logo size="sm" />
        </div>
        <div className="hidden md:block">
          <SearchBar />
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <Link
            href="/settings"
            aria-label="Settings"
            className="text-white/85 w-8 h-8 grid place-items-center hover:text-white transition-colors hidden md:grid"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </Link>
          <NotificationsBell />
          <ConnectWalletButton />
        </div>
      </header>

      {/* Mobile search row */}
      <div className="md:hidden col-span-full -mt-1 mb-2">
        <SearchBar />
      </div>

      <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
