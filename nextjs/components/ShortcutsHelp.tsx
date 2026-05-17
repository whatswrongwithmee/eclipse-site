"use client";

import { useEffect, useState } from "react";

const SHORTCUTS: Array<{ keys: string[]; desc: string }> = [
  { keys: ["/"], desc: "Focus search" },
  { keys: ["1", "2", "3", "4", "5"], desc: "Chart range (1H / 1D / 1W / 1M / ALL)" },
  { keys: ["Y"], desc: "Pick Yes on the active market" },
  { keys: ["N"], desc: "Pick No on the active market" },
  { keys: ["?"], desc: "Toggle this cheat sheet" },
  { keys: ["Esc"], desc: "Close menus / dropdowns" },
];

export function ShortcutsHelp() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onToggle = () => setOpen((o) => !o);
    const onEsc = () => setOpen(false);
    window.addEventListener("eclipse:toggle-help", onToggle);
    window.addEventListener("eclipse:escape", onEsc);
    return () => {
      window.removeEventListener("eclipse:toggle-help", onToggle);
      window.removeEventListener("eclipse:escape", onEsc);
    };
  }, []);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setOpen(false)}>
      <div onClick={(e) => e.stopPropagation()} className="bg-surface border border-line-2 rounded-2xl p-6 w-full max-w-[460px]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[16px] font-medium">Keyboard shortcuts</h2>
          <button onClick={() => setOpen(false)} aria-label="Close" className="text-muted hover:text-white">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="flex flex-col divide-y divide-line">
          {SHORTCUTS.map((s) => (
            <div key={s.desc} className="flex items-center justify-between py-2.5 text-[13px]">
              <div className="text-white/90">{s.desc}</div>
              <div className="flex gap-1.5">
                {s.keys.map((k) => (
                  <kbd key={k} className="font-sans text-[11px] bg-surface-2 border border-line rounded px-2 py-0.5 text-white/90">
                    {k}
                  </kbd>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="text-muted-2 text-[11.5px] text-center mt-4">
          Press <kbd className="bg-surface-2 border border-line rounded px-1.5 py-0.5 text-[10.5px]">?</kbd> any time
        </div>
      </div>
    </div>
  );
}
