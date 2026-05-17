"use client";

import { useState } from "react";

/**
 * Renders the market icon as an <img> with graceful fallback.
 * Lives in its own client component because `onError` needs to be a function,
 * which can't be passed from a Server Component.
 */
export function MarketOrb({
  icon,
  fallback,
  accentBright,
  accentDark,
}: {
  icon?: string;
  fallback: string; // single character
  accentBright: string;
  accentDark: string;
}) {
  const [broken, setBroken] = useState(false);
  const showImg = icon && !broken;

  return (
    <div className="relative w-[44px] h-[44px] rounded-full shrink-0 grid place-items-center overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(circle at 30% 25%, ${accentBright}, ${accentDark} 75%)`,
          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)",
        }}
      />
      {showImg ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={icon}
          alt=""
          className="relative w-[36px] h-[36px] rounded-full object-cover"
          onError={() => setBroken(true)}
        />
      ) : (
        <span className="relative text-white text-[17px] font-medium -tracking-[0.02em]">
          {fallback}
        </span>
      )}
    </div>
  );
}
