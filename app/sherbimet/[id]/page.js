import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, doctor, euro, initials, service } from "../../../lib/data";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const s = service(id);
  return { title: s ? s.name : "Shërbimi" };
}

export default async function Detail({ params }) {
  const { id } = await params;
  const s = service(id);
  if (!s) notFound();
  const related = SERVICES.filter((x) => x.cat === s.cat && x.id !== s.id);
  return (
    <>
      <Link href="/sherbimet" className="back">← Të gjitha shërbimet</Link>
      <h1 className="h1">{s.name}</h1>
      <div className="chips" style={{ margin: "8px 0 12px" }}>
        <span className="pill go">{euro(s.price)}</span>
        <span className="pill">⏱ {s.min} min</span>
        <span className="pill">{s.cat}</span>
      </div>
      <p>{s.long}</p>

      <h2>Si zhvillohet</h2>
      <ol className="steps">{s.steps.map((t) => (<li key={t}>{t}</li>))}</ol>
      <div className="card tip">💡 {s.tip}</div>

      <h2>Kush e bën</h2>
      {s.docs.map((did, i) => { const d = doctor(did); return (
        <Link key={did} href={`/rezervo?s=${s.id}&m=${did}`} className="card item link">
          <div className="avatar" style={{ "--h": 190 + i * 40 }}>{initials(d.name)}</div>
          <div><b>{d.name}</b><p className="mu">{d.role}</p></div>
        </Link>
      ); })}

      <Link href={`/rezervo?s=${s.id}`} className="btn">Rezervo këtë shërbim</Link>

      {related.length > 0 && (
        <>
          <h2>Shërbime të ngjashme</h2>
          <div className="grid">
            {related.map((r) => (
              <Link key={r.id} href={`/sherbimet/${r.id}`} className="card link">
                <div className="spread"><b>{r.name}</b><span className="price">{euro(r.price)}</span></div>
                <p className="mu">{r.short}</p>
              </Link>
            ))}
          </div>
        </>
      )}
    </>
  );
}
