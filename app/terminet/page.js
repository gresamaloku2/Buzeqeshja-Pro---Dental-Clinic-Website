"use client";
import Link from "next/link";
import { CLINIC, doctor, euro, service } from "../../lib/data";
import { downloadIcs } from "../../lib/ics";
import { useAppointments } from "../../lib/useAppointments";

function countdown(ms) {
  const diff = ms - Date.now();
  const h = Math.floor(diff / 3600000);
  if (h < 1) return "Pas më pak se një ore";
  if (h < 24) return `Pas ${h} orësh`;
  return `Pas ${Math.floor(h / 24)} ditësh`;
}

function Card({ o, onCancel, past }) {
  const s = service(o.sid);
  const msg = encodeURIComponent(`Përshëndetje, termini im #${o.no}: ${s.name}, ${o.dl} në ${o.h}.`);
  return (
    <div className="card">
      <div className="spread"><b>{s.name}</b><span className="price">{euro(s.price)}</span></div>
      <p className="mu">{o.dl} · {o.h} · {doctor(o.did).name}</p>
      <p className="mu">Kodi #{o.no}</p>
      <p className={past ? "mu" : "ok"}>{past ? "Ka kaluar" : `✓ ${countdown(o.startMs)}`}</p>
      {o.notes && <p className="note">“{o.notes}”</p>}
      {!past && (
        <>
          <a className="btn wa small" href={`https://wa.me/${CLINIC.wa}?text=${msg}`} target="_blank" rel="noopener noreferrer">Konfirmo në WhatsApp</a>
          <button className="btn alt small" onClick={() => downloadIcs(o, s)}>📆 Shto në kalendar</button>
          <Link className="btn alt small" href={`/rezervo?r=${o.no}`}>Ndrysho orën</Link>
        </>
      )}
      <button className="btn ghost small" onClick={() => { if (confirm("Të fshihet ky termin?")) onCancel(o.no); }}>{past ? "Fshije" : "Anulo terminin"}</button>
    </div>
  );
}

export default function Terminet() {
  const { items, ready, remove } = useAppointments();
  if (!ready) return <p className="mu">Duke ngarkuar…</p>;
  const nowMs = Date.now();
  const up = items.filter((o) => o.startMs >= nowMs);
  const past = items.filter((o) => o.startMs < nowMs).reverse();
  if (!items.length)
    return (
      <>
        <h1 className="h1">Terminet e mia</h1>
        <p className="mu">Nuk ke asnjë termin ende.</p>
        <Link href="/rezervo" className="btn">Rezervo tani</Link>
      </>
    );
  return (
    <>
      <h1 className="h1">Terminet e mia</h1>
      <h2>Të ardhshmet</h2>
      {up.length ? <div className="grid">{up.map((o) => <Card key={o.no} o={o} onCancel={remove} />)}</div> : <p className="mu">Nuk ke termin të ardhshëm.</p>}
      {past.length > 0 && (<><h2>Historiku</h2><div className="grid">{past.map((o) => <Card key={o.no} o={o} onCancel={remove} past />)}</div></>)}
    </>
  );
}
