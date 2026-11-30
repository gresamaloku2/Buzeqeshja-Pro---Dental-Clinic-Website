import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="h1">Faqja nuk u gjet</h1>
      <p className="mu">Adresa që hape nuk ekziston.</p>
      <Link href="/" className="btn">Kthehu në ballinë</Link>
    </>
  );
}
