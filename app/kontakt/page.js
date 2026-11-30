import HoursTable from "../../components/HoursTable";
import { CLINIC } from "../../lib/data";

export const metadata = { title: "Kontakt dhe orari" };

export default function Kontakt() {
  return (
    <>
      <h1 className="h1">Kontakt dhe orari</h1>
      <div className="card">
        <p>📍 {CLINIC.address}</p>
        <p>📞 {CLINIC.phone}</p>
        <a className="btn" href={`tel:${CLINIC.phone.replace(/\s/g, "")}`}>Thirr tani</a>
        <a className="btn wa" href={`https://wa.me/${CLINIC.wa}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a className="btn alt" href={CLINIC.maps} target="_blank" rel="noopener noreferrer">🗺️ Hap në hartë</a>
      </div>
      <h2>Orari i punës</h2>
      <HoursTable />
      <p className="mu">Për urgjenca jashtë orarit: thirr 112.</p>
    </>
  );
}
