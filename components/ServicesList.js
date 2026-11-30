"use client";
import Link from "next/link";
import { useState } from "react";
import { CATS, SERVICES, euro } from "../lib/data";

export default function ServicesList() {
  const [cat, setCat] = useState("Të gjitha");
  const [q, setQ] = useState("");
  const list = SERVICES.filter((s) => (cat === "Të gjitha" || s.cat === cat) && (s.name + s.short).toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <>
      <input type="search" placeholder="Kërko shërbim (p.sh. bardhim)" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="chips scroll">
        {["Të gjitha", ...CATS].map((c) => (
          <button key={c} className={`chip ${cat === c ? "sel" : ""}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="grid">
        {list.map((s) => (
          <Link key={s.id} href={`/sherbimet/${s.id}`} className="card link">
            <div className="spread"><b>{s.name}</b><span className="price">{euro(s.price)}</span></div>
            <p className="mu">{s.short}</p>
            <p className="mu">⏱ {s.min} min</p>
          </Link>
        ))}
      </div>
      {!list.length && <p className="mu">Nuk u gjet asnjë shërbim.</p>}
    </>
  );
}
