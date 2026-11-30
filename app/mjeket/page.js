import Link from "next/link";
import { DOCTORS, WEEK, initials } from "../../lib/data";

export const metadata = { title: "Mjekët tanë" };

export default function Mjeket() {
  return (
    <>
      <h1 className="h1">Mjekët tanë</h1>
      <p className="mu">Ekip i vogël, me përvojë dhe me kohë për secilin pacient.</p>
      <div className="grid" style={{ marginTop: 12 }}>
        {DOCTORS.map((d, i) => (
          <div className="card" key={d.id}>
            <div className="item">
              <div className="avatar big" style={{ "--h": 190 + i * 40 }}>{initials(d.name)}</div>
              <div><b>{d.name}</b><p className="mu">{d.role}</p></div>
            </div>
            <p>{d.bio}</p>
            <p className="mu">🎓 {d.years} vjet përvojë · 🗣 {d.langs}</p>
            <p className="mu">📅 {WEEK.filter((w) => d.days.includes(w.d)).map((w) => w.n.replace("E ", "")).join(", ")}</p>
            <Link href={`/rezervo?m=${d.id}`} className="btn small">Rezervo me {d.name.replace("Dr. ", "Dr. ").split(" ")[1]}</Link>
          </div>
        ))}
      </div>
    </>
  );
}
