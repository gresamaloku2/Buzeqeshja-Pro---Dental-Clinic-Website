import Link from "next/link";
import OpenNow from "../components/OpenNow";
import { CLINIC, DOCTORS, FAQ, REVIEWS, SERVICES, STATS, euro, initials } from "../lib/data";

export default function Home() {
  const tel = `tel:${CLINIC.phone.replace(/\s/g, "")}`;
  return (
    <>
      <section className="hero">
        <OpenNow />
        <h1>Buzëqeshje e shëndetshme, <b>pa pritje</b></h1>
        <p>Kontroll, pastrim, mbushje, bardhim dhe ortodonci në Prishtinë. Rezervo orën online në disa klikime.</p>
        <div className="herobtns">
          <Link href="/rezervo" className="btn">Rezervo termin</Link>
          <Link href="/triazh" className="btn ghostw">Të dhemb dhëmbi?</Link>
        </div>
        <div className="stats">
          {STATS.map(([v, l]) => (<div key={l}><b>{v}</b><span>{l}</span></div>))}
        </div>
      </section>

      <h2>Si funksionon</h2>
      <div className="grid3">
        {[["1", "Zgjidh shërbimin", "Shiko çmimin dhe kohëzgjatjen para se të rezervosh."], ["2", "Zgjidh orën", "Sheh vetëm orët e lira të mjekut."], ["3", "Konfirmo", "Dërgo mesazhin në WhatsApp dhe termini është i sigurt."]].map(([n, t, d]) => (
          <div className="card step" key={n}><span className="num">{n}</span><b>{t}</b><p className="mu">{d}</p></div>
        ))}
      </div>

      <div className="spread"><h2>Shërbimet më të kërkuara</h2><Link href="/sherbimet" className="more">Të gjitha →</Link></div>
      <div className="grid">
        {["s1", "s2", "s3", "s6"].map((id) => { const s = SERVICES.find((x) => x.id === id); return (
          <Link key={id} href={`/sherbimet/${id}`} className="card link">
            <div className="spread"><b>{s.name}</b><span className="price">{euro(s.price)}</span></div>
            <p className="mu">{s.short}</p>
          </Link>
        ); })}
      </div>

      <div className="spread"><h2>Mjekët tanë</h2><Link href="/mjeket" className="more">Shiko profilet →</Link></div>
      <div className="grid">
        {DOCTORS.map((d, i) => (
          <div className="card item" key={d.id}>
            <div className="avatar" style={{ "--h": 190 + i * 40 }}>{initials(d.name)}</div>
            <div><b>{d.name}</b><p className="mu">{d.role}</p></div>
          </div>
        ))}
      </div>

      <h2>Çfarë thonë pacientët</h2>
      <div className="grid3">
        {REVIEWS.map(([n, t]) => (
          <div className="card" key={n}><p className="stars">★★★★★</p><p>“{t}”</p><p className="mu">{n}</p></div>
        ))}
      </div>

      <h2>Pyetje të shpeshta</h2>
      {FAQ.map(([q, a]) => (
        <details className="card" key={q}><summary>{q}</summary><p className="mu">{a}</p></details>
      ))}

      <div className="cta">
        <h2 style={{ margin: 0 }}>Gati për terminin?</h2>
        <p>Rezervo online ose na thirr drejtpërdrejt.</p>
        <Link href="/rezervo" className="btn">Rezervo termin</Link>
        <a href={tel} className="btn ghostw">📞 {CLINIC.phone}</a>
      </div>
    </>
  );
}
