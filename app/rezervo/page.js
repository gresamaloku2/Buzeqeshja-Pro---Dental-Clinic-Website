"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CLINIC, DOCTORS, SERVICES, allDays, dayKey, dayLabel, doctor, euro, freeDoctor, hoursFor, service } from "../../lib/data";
import { downloadIcs } from "../../lib/ics";
import { useAppointments } from "../../lib/useAppointments";

const STEPS = ["Shërbimi", "Koha", "Të dhënat", "Konfirmo"];

export default function Rezervo() {
  const { items, ready, add, replace } = useAppointments();
  const [step, setStep] = useState(0);
  const [days, setDays] = useState([]);
  const [f, setF] = useState({ s: null, did: "any", d: null, h: null, name: "", phone: "", notes: "", first: true });
  const [err, setErr] = useState("");
  const [done, setDone] = useState(null);
  const [resched, setResched] = useState(null); // null = ende s’dihet, false = nuk ka, numër = kodi i terminit

  useEffect(() => {
    setDays(allDays());
    const q = new URLSearchParams(window.location.search);
    const s = q.get("s"), m = q.get("m");
    setF((x) => ({ ...x, ...(m && doctor(m) ? { did: m } : {}), ...(s && service(s) ? { s } : {}) }));
    if (s && service(s)) setStep(1);
  }, []);

  useEffect(() => {
    if (!ready || resched !== null) return;
    const r = new URLSearchParams(window.location.search).get("r");
    const o = r && items.find((a) => String(a.no) === r);
    if (!o) return setResched(false);
    setF((x) => ({ ...x, s: o.sid, did: "any", name: o.name, phone: o.phone || "", notes: o.notes || "", first: false }));
    setStep(1);
    setResched(o.no);
  }, [ready, items, resched]);

  const set = (p) => { setF((x) => ({ ...x, ...p })); setErr(""); };
  const svc = f.s ? service(f.s) : null;
  const dayObj = days.find((d) => dayKey(d) === f.d);
  const now = new Date();
  const mine = items.filter((a) => a.no !== resched);
  const isPast = (d, h) => dayKey(d) === dayKey(now) && parseInt(h) <= now.getHours();
  const works = (d) => !svc || (f.did === "any" ? svc.docs : [f.did]).some((id) => doctor(id).days.includes(d.getDay()));
  const doc = (d, h) => (svc && !isPast(d, h) ? freeDoctor(f.s, f.did, d, h, mine) : null);

  function next() {
    const phone = f.phone.replace(/[\s-]/g, "");
    if (step === 0 && !svc) return setErr("Zgjidh një shërbim.");
    if (step === 1 && (!dayObj || !f.h)) return setErr("Zgjidh ditën dhe orën.");
    if (step === 2) {
      if (f.name.trim().length < 3) return setErr("Shkruaj emrin e plotë.");
      if (!/^(\+383|0)?4\d{7}$/.test(phone)) return setErr("Numri duhet të jetë i Kosovës, p.sh. 044123456.");
    }
    setErr("");
    setStep(step + 1);
  }

  function confirm() {
    const did = doc(dayObj, f.h);
    if (!did) { setStep(1); return setErr("Kjo orë u zu. Zgjidh një tjetër."); }
    const o = {
      no: Math.floor(1000 + Math.random() * 9000), sid: f.s, did, dk: f.d, dl: dayLabel(dayObj), h: f.h,
      startMs: new Date(dayObj.getFullYear(), dayObj.getMonth(), dayObj.getDate(), parseInt(f.h)).getTime(),
      name: f.name.trim(), phone: f.phone.trim(), notes: f.notes.trim(), first: f.first,
    };
    if (resched) replace(resched, o); else add(o);
    setDone(o);
    window.scrollTo(0, 0);
  }

  if (done) {
    const s = service(done.sid);
    const msg = encodeURIComponent(`Përshëndetje, dua të konfirmoj terminin #${done.no}: ${s.name}, ${done.dl} në ${done.h} me ${doctor(done.did).name}. Emri: ${done.name}, tel: ${done.phone}.`);
    return (
      <div className="success">
        <div className="bigcheck">✓</div>
        <h1 className="h1">Termini u regjistrua</h1>
        <p className="mu">Kodi #{done.no} · {s.name}<br />{done.dl} në {done.h} · {doctor(done.did).name}</p>
        <div className="card tip" style={{ textAlign: "left" }}>Hapi i fundit: dërgoje mesazhin te klinika në WhatsApp, që termini të konfirmohet.</div>
        <a className="btn wa" href={`https://wa.me/${CLINIC.wa}?text=${msg}`} target="_blank" rel="noopener noreferrer">Dërgo konfirmimin në WhatsApp</a>
        <button className="btn alt" onClick={() => downloadIcs(done, s)}>📆 Shto në kalendar</button>
        <Link href="/terminet" className="btn alt">Shiko terminet e mia</Link>
      </div>
    );
  }

  const docsFor = svc ? svc.docs : DOCTORS.map((d) => d.id);

  return (
    <>
      <h1 className="h1">{resched ? "Ndrysho terminin" : "Rezervo termin"}</h1>
      <div className="stepper" aria-label="Hapat">
        {STEPS.map((t, i) => (<div key={t} className={`st ${i === step ? "now" : i < step ? "done" : ""}`}><span>{i < step ? "✓" : i + 1}</span>{t}</div>))}
      </div>

      {step === 0 && (
        <>
          <h2>Çfarë të duhet?</h2>
          {SERVICES.map((s) => (
            <button type="button" key={s.id} className={`opt ${f.s === s.id ? "sel" : ""}`} onClick={() => set({ s: s.id, did: f.did !== "any" && s.docs.includes(f.did) ? f.did : "any", d: null, h: null })}>
              <span>{s.name}<small>{s.min} min · {s.short}</small></span><span className="price">{euro(s.price)}</span>
            </button>
          ))}
        </>
      )}

      {step === 1 && svc && (
        <>
          <h2>Mjeku</h2>
          <div className="chips">
            <button type="button" className={`chip ${f.did === "any" ? "sel" : ""}`} onClick={() => set({ did: "any", d: null, h: null })}>Cilido i lirë</button>
            {docsFor.map((id) => (
              <button type="button" key={id} className={`chip ${f.did === id ? "sel" : ""}`} onClick={() => set({ did: id, d: null, h: null })}>{doctor(id).name}</button>
            ))}
          </div>
          <h2>Dita</h2>
          <div className="chips">
            {days.map((d) => (
              <button type="button" key={dayKey(d)} disabled={!works(d)} className={`chip ${f.d === dayKey(d) ? "sel" : ""}`} onClick={() => set({ d: dayKey(d), h: null })}>{dayLabel(d)}</button>
            ))}
          </div>
          {dayObj && (
            <>
              <h2>Ora</h2>
              <div className="chips">
                {hoursFor(dayObj).map((h) => (
                  <button type="button" key={h} disabled={!doc(dayObj, h)} className={`chip ${f.h === h ? "sel" : ""}`} onClick={() => set({ h })}>{h}</button>
                ))}
              </div>
              {f.h && doc(dayObj, f.h) && <p className="mu">Mjeku: {doctor(doc(dayObj, f.h)).name}</p>}
            </>
          )}
        </>
      )}

      {step === 2 && (
        <>
          <h2>Të dhënat e tua</h2>
          <input placeholder="Emri dhe mbiemri" autoComplete="name" value={f.name} onChange={(e) => set({ name: e.target.value })} />
          <input placeholder="Telefoni (044 123 456)" type="tel" autoComplete="tel" value={f.phone} onChange={(e) => set({ phone: e.target.value })} />
          <label className="check"><input type="checkbox" checked={f.first} onChange={(e) => set({ first: e.target.checked })} /> Vij për herë të parë</label>
          <textarea rows={3} placeholder="Shënim për mjekun (opsional): alergji, dhimbje, ilaçe…" value={f.notes} onChange={(e) => set({ notes: e.target.value })} />
        </>
      )}

      {step === 3 && svc && dayObj && (
        <>
          <h2>Përmbledhje</h2>
          <div className="card">
            {[["Shërbimi", svc.name], ["Çmimi", euro(svc.price)], ["Mjeku", doctor(doc(dayObj, f.h) || f.did === "any" ? doc(dayObj, f.h) || svc.docs[0] : f.did).name], ["Koha", `${dayLabel(dayObj)} në ${f.h}`], ["Emri", f.name], ["Telefoni", f.phone]].map(([k, v]) => (
              <div className="spread sumrow" key={k}><span className="mu">{k}</span><b>{v}</b></div>
            ))}
          </div>
          <p className="mu">Paguhet në klinikë. Pas konfirmimit do të të dalë butoni për ta dërguar terminin në WhatsApp.</p>
        </>
      )}

      <p className="err" role="alert">{err}</p>
      <div className="navbtns">
        {step > 0 && <button type="button" className="btn alt" onClick={() => { setErr(""); setStep(step - 1); }}>← Kthehu</button>}
        {step < 3 ? <button type="button" className="btn" onClick={next}>Vazhdo</button> : <button type="button" className="btn" onClick={confirm}>Konfirmo terminin</button>}
      </div>
    </>
  );
}
