"use client";
import { useEffect, useState } from "react";
import { dayHours } from "../lib/data";

export default function OpenNow() {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const n = new Date();
    const w = dayHours(n.getDay());
    setOpen(!!w && w.o != null && n.getHours() >= w.o && n.getHours() < w.c);
  }, []);
  if (open === null) return null;
  return <span className={`pill ${open ? "go" : "stop"}`}>{open ? "● Hapur tani" : "● Mbyllur tani"}</span>;
}
