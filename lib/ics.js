import { CLINIC } from "./data";

export function downloadIcs(o, s) {
  const p = (n) => String(n).padStart(2, "0");
  const f = (x) => `${x.getFullYear()}${p(x.getMonth() + 1)}${p(x.getDate())}T${p(x.getHours())}${p(x.getMinutes())}00`;
  const st = new Date(o.startMs);
  const en = new Date(o.startMs + s.min * 60000);
  const text = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Buzeqeshja//SQ", "BEGIN:VEVENT",
    `UID:${o.no}@buzeqeshja`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(st)}`, `DTEND:${f(en)}`,
    `SUMMARY:${s.name} · ${CLINIC.short}`, `LOCATION:${CLINIC.address}`, "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/calendar" }));
  a.download = `termini-${o.no}.ics`;
  a.click();
  URL.revokeObjectURL(a.href);
}
