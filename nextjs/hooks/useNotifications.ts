"use client";

import { useEffect, useState } from "react";

export type Notification = {
  id: string;
  ts: number;
  title: string;
  body?: string;
  href?: string;
  read: boolean;
  kind: "trade" | "price" | "info";
};

const KEY = "eclipse.notifications";
const MAX = 30;

function read(): Notification[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.slice(0, MAX) : [];
  } catch { return []; }
}
function write(list: Notification[]) {
  try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX))); } catch {}
}

export function useNotifications() {
  const [list, setList] = useState<Notification[]>([]);

  useEffect(() => { setList(read()); }, []);
  useEffect(() => {
    const onStorage = (e: StorageEvent) => { if (e.key === KEY) setList(read()); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const push = (n: Omit<Notification, "id" | "ts" | "read">) => {
    setList((prev) => {
      const next: Notification[] = [
        { ...n, id: Math.random().toString(36).slice(2, 10), ts: Date.now(), read: false },
        ...prev,
      ].slice(0, MAX);
      write(next);
      return next;
    });
  };
  const markAllRead = () => {
    setList((prev) => {
      const next = prev.map((n) => ({ ...n, read: true }));
      write(next);
      return next;
    });
  };
  const clear = () => { setList([]); write([]); };
  const unread = list.filter((n) => !n.read).length;

  return { list, push, unread, markAllRead, clear };
}
