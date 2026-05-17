"use client";

import { useEffect, useState } from "react";

const REFERRER_KEY    = "eclipse.referrer";    // who invited me
const MY_CODE_KEY     = "eclipse.referral.me"; // my own code
const ACCEPTED_KEY    = "eclipse.referral.accepted"; // people I brought in (local counter)

function rand(n = 8) {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < n; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function getOrCreateMyCode(): string {
  if (typeof window === "undefined") return "";
  let code = localStorage.getItem(MY_CODE_KEY);
  if (!code) {
    code = "ECL-" + rand(6);
    localStorage.setItem(MY_CODE_KEY, code);
  }
  return code;
}

function readReferrer(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(REFERRER_KEY);
}
function readAccepted(): number {
  if (typeof window === "undefined") return 0;
  return parseInt(localStorage.getItem(ACCEPTED_KEY) ?? "0", 10) || 0;
}

export function useReferral() {
  const [myCode, setMyCode] = useState("");
  const [referrer, setReferrer] = useState<string | null>(null);
  const [accepted, setAccepted] = useState(0);

  useEffect(() => {
    setMyCode(getOrCreateMyCode());
    setReferrer(readReferrer());
    setAccepted(readAccepted());
  }, []);

  return { myCode, referrer, accepted };
}

/** Drops into the root layout to capture ?ref=CODE on the first visit. */
export function ReferralCapture() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");
    if (!ref) return;

    // Self-invite guard
    const mine = getOrCreateMyCode();
    if (ref === mine) return;

    const existing = localStorage.getItem(REFERRER_KEY);
    if (!existing) {
      localStorage.setItem(REFERRER_KEY, ref);
      // Bump the local accepted counter for the referrer demo flow.
      // (In a real system this lives server-side.)
      const cnt = (parseInt(localStorage.getItem(ACCEPTED_KEY) ?? "0", 10) || 0) + 1;
      localStorage.setItem(ACCEPTED_KEY, String(cnt));
    }
  }, []);
  return null;
}
