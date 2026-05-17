"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string; icon: React.ReactNode };

const navMain: Item[] = [
  { href: "/dashboard", label: "Dashboard", icon: <IconHome /> },
  { href: "/explore",   label: "Explore",   icon: <IconCompass /> },
  { href: "/watchlist", label: "Watchlist", icon: <IconStar /> },
  { href: "/bets",      label: "My Bets",   icon: <IconChart /> },
  { href: "/portfolio", label: "Portfolio", icon: <IconClock /> },
  { href: "/referral",  label: "Refer",     icon: <IconGift /> },
  { href: "/about",     label: "How it works", icon: <IconBook /> },
];

const navMarkets: Item[] = [
  { href: "#", label: "Politics",      icon: <IconBuilding /> },
  { href: "#", label: "Economy",       icon: <IconDollar /> },
  { href: "#", label: "Technology",    icon: <IconChip /> },
  { href: "#", label: "World",         icon: <IconGlobe /> },
  { href: "#", label: "Sports",        icon: <IconStar /> },
  { href: "#", label: "Science",       icon: <IconAtom /> },
  { href: "#", label: "Entertainment", icon: <IconSparkle /> },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside
      aria-label="Primary"
      className="bg-surface border border-line rounded-[14px] p-3 pt-[14px] flex flex-col gap-1.5 self-start sticky top-4"
    >
      {navMain.map((i) => (
        <NavLink key={i.label} item={i} active={pathname === i.href} />
      ))}
      <div className="h-px bg-line my-3 mx-1.5" />
      <div className="text-muted-2 text-[12px] py-1 px-3.5">Markets</div>
      {navMarkets.map((i) => (
        <NavLink key={i.label} item={i} active={false} />
      ))}

    </aside>
  );
}

function NavLink({ item, active }: { item: Item; active: boolean }) {
  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3.5 px-3.5 py-[11px] rounded-[10px] text-[14px] transition-colors ${
        active
          ? "bg-surface-2 text-white font-medium"
          : "text-white/70 hover:bg-white/[0.04] hover:text-white"
      }`}
    >
      <span className={active ? "text-white" : "text-white/65"}>{item.icon}</span>
      {item.label}
    </Link>
  );
}

/* icons */
function IconHome()    { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/></svg>; }
function IconCompass() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><circle cx="12" cy="12" r="9"/><path d="m15 9-4 2-2 4 4-2 2-4z"/></svg>; }
function IconChart()   { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><path d="M3 17l5-5 4 4 8-8"/><path d="M14 8h6v6"/></svg>; }
function IconClock()   { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><circle cx="12" cy="12" r="9"/><path d="M12 3v9l7 4"/></svg>; }
function IconBars()    { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><path d="M5 20V10M11 20V4M17 20v-7"/></svg>; }
function IconTrophy()  { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><path d="M8 4h8v4a4 4 0 0 1-8 0V4z"/><path d="M16 4h3a3 3 0 0 1-3 3"/><path d="M8 4H5a3 3 0 0 0 3 3"/><path d="M9 21h6"/><path d="M12 13v8"/></svg>; }
function IconBuilding(){ return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><path d="M3 21h18"/><path d="M5 21V9l7-5 7 5v12"/><path d="M9 21v-6h6v6"/></svg>; }
function IconDollar()  { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 9h4a2 2 0 0 1 0 4H9h4a2 2 0 0 1 0 4H9"/></svg>; }
function IconChip()    { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/></svg>; }
function IconGlobe()   { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>; }
function IconStar()    { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><circle cx="12" cy="12" r="9"/><path d="M12 3l3 6 6 .5-4.5 4 1.5 6-6-3-6 3 1.5-6L3 9.5 9 9z"/></svg>; }
function IconAtom()    { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(45 12 12)"/></svg>; }
function IconSparkle() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><path d="m12 3 2.6 5.5 6 .9-4.4 4.3 1.1 6.1L12 17l-5.3 2.8 1.1-6.1L3.4 9.4l6-.9z"/></svg>; }
function IconGift()    { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v9h14v-9"/><path d="M12 8a3 3 0 1 0-3-3M12 8a3 3 0 1 1 3-3"/></svg>; }
function IconBook()    { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2V5z"/><path d="M8 7h8M8 11h8M8 15h5"/></svg>; }
