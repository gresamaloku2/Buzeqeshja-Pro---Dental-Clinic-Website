import "./globals.css";
import Header from "../components/Header";
import SwRegister from "../components/SwRegister";

export const metadata = {
  title: { default: "Klinika Dentare Buzëqeshja · Rezervo termin", template: "%s · Buzëqeshja" },
  description: "Kontroll, pastrim, mbushje, bardhim dhe ortodonci në Prishtinë. Rezervo online.",
  icons: { icon: "/icon-192.png", apple: "/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "Buzëqeshja", statusBarStyle: "black-translucent" },
};

export const viewport = {
  themeColor: "#0b3b45",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="sq">
      <body>
        <Header />
        <main className="page">{children}</main>
        <SwRegister />
      </body>
    </html>
  );
}
