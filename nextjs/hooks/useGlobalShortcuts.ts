"use client";

import { useEffect } from "react";

/**
 * Global keyboard shortcuts.
 *
 *   /                Focus the top search bar
 *   1..5             Switch chart range (1H / 1D / 1W / 1M / ALL)
 *   y / n            Toggle trade side on the market page
 *   esc              Close open menus / dropdowns
 *   ?                Open the shortcuts cheat sheet (handled by ShortcutsHelp)
 *
 * Components opt in by listening for these custom events:
 *   "eclipse:set-range"    detail: { value: "1h"|"1d"|... }
 *   "eclipse:set-side"     detail: { value: "yes"|"no" }
 */
export function useGlobalShortcuts() {
  useEffect(() => {
    const isTyping = (el: EventTarget | null) => {
      if (!(el instanceof HTMLElement)) return false;
      const tag = el.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || el.isContentEditable;
    };

    const fire = (name: string, value: string) => {
      window.dispatchEvent(new CustomEvent(name, { detail: { value } }));
    };

    const onKey = (e: KeyboardEvent) => {
      if (isTyping(e.target)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      switch (e.key) {
        case "/": {
          e.preventDefault();
          const input = document.querySelector<HTMLInputElement>('input[placeholder^="Search"]');
          input?.focus();
          break;
        }
        case "?":
          window.dispatchEvent(new CustomEvent("eclipse:toggle-help"));
          break;
        case "Escape":
          window.dispatchEvent(new CustomEvent("eclipse:escape"));
          break;
        case "1": fire("eclipse:set-range", "1h"); break;
        case "2": fire("eclipse:set-range", "1d"); break;
        case "3": fire("eclipse:set-range", "1w"); break;
        case "4": fire("eclipse:set-range", "1m"); break;
        case "5": fire("eclipse:set-range", "max"); break;
        case "y": case "Y": fire("eclipse:set-side", "yes"); break;
        case "n": case "N": fire("eclipse:set-side", "no"); break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
