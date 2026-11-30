"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", icon: "🏠", label: "Ballina" },
  { href: "/sherbimet", icon: "🦷", label: "Shërbimet" },
  { href: "/rezervo", icon: "📅", label: "Rezervo" },
  { href: "/triazh", icon: "🩺", label: "Triazh" },
  { href: "/terminet", icon: "🧾", label: "Terminet" },
];
const LINKS = [
  { href: "/sherbimet", label: "Shërbimet" },
  { href: "/mjeket", label: "Mjekët" },
  { href: "/triazh", label: "Triazh" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/terminet", label: "Terminet e mia" },
];

export default function Header() {
  const path = usePathname();
  const on = (h) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <>
      <header className="topbar">
        <div className="topin">
          <Link href="/" className="brand"><span className="logo">🦷</span>Buzëqeshja</Link>
          <nav className="links" aria-label="Menuja">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={on(l.href) ? "on" : ""}>{l.label}</Link>
            ))}
          </nav>
          <Link href="/rezervo" className="topbtn">Rezervo</Link>
        </div>
      </header>
      <nav className="nav" aria-label="Navigimi kryesor">
        {TABS.map((t) => (
          <Link key={t.href} href={t.href} className={on(t.href) ? "on" : ""}>
            <span>{t.icon}</span>
            {t.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
