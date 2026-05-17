"use client";

import { Suspense, useEffect, useState } from "react";
import { DashboardShell } from "@/components/DashboardShell";
import { useSettings } from "@/hooks/useSettings";
import { useNotifications } from "@/hooks/useNotifications";

export default function SettingsPage() {
  return (
    <DashboardShell>
      <div className="mb-6">
        <div className="text-muted text-[12px] tracking-[0.14em] uppercase mb-1">Account</div>
        <h1 className="text-[28px] font-normal -tracking-[0.01em] leading-none">Settings</h1>
        <p className="text-muted text-[14px] mt-2">
          Local preferences. Stored in your browser only.
        </p>
      </div>

      <Suspense>
        <SettingsBody />
      </Suspense>
    </DashboardShell>
  );
}

function SettingsBody() {
  const { settings, update } = useSettings();
  const { clear } = useNotifications();
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    if (!savedFlash) return;
    const id = setTimeout(() => setSavedFlash(false), 1500);
    return () => clearTimeout(id);
  }, [savedFlash]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-[920px]">
      {/* Trade defaults */}
      <Card title="Trade defaults" subtitle="Pre-fill values for the trade box.">
        <Row label="Currency" hint="Eclipse trades and balances are in USDT.">
          <div className="border border-line rounded-md px-3 py-2 text-[13px] tabular-nums bg-surface-2">USDT</div>
        </Row>
        <Row label="Slippage tolerance" hint="Max price drift you accept on submit.">
          <div className="flex gap-1.5">
            {[0.1, 0.5, 1, 2].map((v) => (
              <button
                key={v}
                onClick={() => { update({ slippage: v }); setSavedFlash(true); }}
                className={`px-3 py-1.5 rounded-md text-[12.5px] border transition-colors ${
                  settings.slippage === v
                    ? "bg-white text-black border-white"
                    : "bg-surface-2 text-white/85 border-line hover:bg-white/[0.04]"
                }`}
              >
                {v}%
              </button>
            ))}
            <input
              type="number"
              min={0.01}
              step={0.1}
              value={settings.slippage}
              onChange={(e) => { update({ slippage: Math.max(0.01, parseFloat(e.target.value) || 0.5) }); setSavedFlash(true); }}
              className="w-20 px-2.5 py-1.5 rounded-md bg-surface-2 border border-line text-[12.5px] text-white outline-none focus:border-white/20"
            />
          </div>
        </Row>
      </Card>

      {/* Display */}
      <Card title="Display" subtitle="Visual preferences for this device.">
        <Row label="Reduce motion" hint="Disable hero/orb animations.">
          <Toggle
            checked={settings.reduceMotion}
            onChange={(v) => { update({ reduceMotion: v }); setSavedFlash(true); }}
          />
        </Row>
      </Card>

      {/* Data */}
      <Card title="Data" subtitle="Your locally-saved state.">
        <Row label="Notifications" hint="Clear all stored notifications.">
          <button
            onClick={() => clear()}
            className="border border-line bg-surface-2 hover:bg-white/[0.04] rounded-md px-3 py-1.5 text-[12.5px]"
          >
            Clear
          </button>
        </Row>
        <Row label="Watchlist" hint="Wipe your saved markets.">
          <button
            onClick={() => { try { localStorage.removeItem("eclipse.watchlist"); window.dispatchEvent(new StorageEvent("storage", { key: "eclipse.watchlist" })); } catch {} }}
            className="border border-line bg-surface-2 hover:bg-white/[0.04] rounded-md px-3 py-1.5 text-[12.5px]"
          >
            Reset
          </button>
        </Row>
      </Card>

      {/* About */}
      <Card title="About" subtitle="Eclipse runs on a public prediction-market data layer.">
        <Row label="Version" hint="">
          <span className="text-muted text-[12.5px]">0.2 · partia 2</span>
        </Row>
        <Row label="Shortcuts" hint="Open keyboard cheat sheet.">
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("eclipse:toggle-help"))}
            className="border border-line bg-surface-2 hover:bg-white/[0.04] rounded-md px-3 py-1.5 text-[12.5px]"
          >
            Show ( ? )
          </button>
        </Row>
      </Card>

      {savedFlash && (
        <div className="fixed bottom-6 right-6 bg-success/15 text-success border border-success/40 rounded-lg px-4 py-2 text-[13px]">
          Saved
        </div>
      )}
    </div>
  );
}

function Card({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <section className="bg-surface border border-line rounded-[14px] p-5">
      <h3 className="text-[15px] font-medium">{title}</h3>
      <p className="text-muted text-[12.5px] mt-0.5 mb-4">{subtitle}</p>
      <div className="flex flex-col divide-y divide-line">{children}</div>
    </section>
  );
}

function Row({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-medium text-white">{label}</div>
        {hint && <div className="text-[11.5px] text-muted mt-0.5">{hint}</div>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      role="switch"
      aria-checked={checked}
      className={`w-10 h-6 rounded-full p-0.5 transition-colors ${checked ? "bg-white" : "bg-surface-2 border border-line"}`}
    >
      <span className={`block w-5 h-5 rounded-full transition-transform ${checked ? "translate-x-4 bg-black" : "translate-x-0 bg-white/80"}`} />
    </button>
  );
}
