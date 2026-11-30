"use client";
import { useCallback, useEffect, useState } from "react";

// Ruajtja është e izoluar këtu: kur të shtosh databazë (p.sh. Neon), ndrysho vetëm këtë skedar.
const KEY = "bz-pro-appts";

export function useAppointments() {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setItems(JSON.parse(localStorage.getItem(KEY) || "[]"));
    } catch {}
    setReady(true);
  }, []);

  const persist = useCallback((next) => {
    const sorted = [...next].sort((a, b) => a.startMs - b.startMs);
    setItems(sorted);
    try {
      localStorage.setItem(KEY, JSON.stringify(sorted));
    } catch {}
  }, []);

  return {
    items,
    ready,
    add: (a) => persist([...items, a]),
    remove: (no) => persist(items.filter((a) => a.no !== no)),
    replace: (oldNo, a) => persist([...items.filter((x) => x.no !== oldNo), a]),
  };
}
