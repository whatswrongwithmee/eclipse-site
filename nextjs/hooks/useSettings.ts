"use client";

import { useEffect, useState } from "react";

type Settings = {
  /** Slippage tolerance for trades, in percent (e.g. 0.5 = 0.5%) */
  slippage: number;
  /** Display currency. Eclipse is USDT-only at the moment. */
  currency: "USDT";
  /** Reduce-motion override regardless of OS setting */
  reduceMotion: boolean;
};

const KEY = "eclipse.settings";
const DEFAULTS: Settings = { slippage: 0.5, currency: "USDT", reduceMotion: false };

function read(): Settings {
  if (typeof window === "undefined") return DEFAULTS;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULTS;
    return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch { return DEFAULTS; }
}

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(DEFAULTS);

  useEffect(() => { setSettings(read()); }, []);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => { if (e.key === KEY) setSettings(read()); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const update = (patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  };

  return { settings, update };
}

/** Convenience: format USDT amount using the user's currency setting. */
export function fmtCurrency(n: number, frac = 2): string {
  return (
    n.toLocaleString("en-US", { minimumFractionDigits: frac, maximumFractionDigits: frac }) +
    " USDT"
  );
}
