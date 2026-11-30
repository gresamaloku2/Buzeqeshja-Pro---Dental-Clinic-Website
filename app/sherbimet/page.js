import ServicesList from "../../components/ServicesList";

export const metadata = { title: "Shërbimet dhe çmimet" };

export default function Sherbimet() {
  return (
    <>
      <h1 className="h1">Shërbimet dhe çmimet</h1>
      <p className="mu" style={{ marginBottom: 12 }}>Paguhet në klinikë. Çmimet janë orientuese dhe konfirmohen pas kontrollit.</p>
      <ServicesList />
    </>
  );
}
