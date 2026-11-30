# Klinika Dentare Buzëqeshja (versioni profesional)

PWA e ndërtuar me Next.js (App Router).

Faqet: Ballina, Shërbimet (+ faqe për secilin), Mjekët, Rezervo (4 hapa), Triazh, Terminet, Kontakt.

## Nisja
    npm install
    npm run dev        # http://localhost:3000

## Çfarë ndryshon për klinikën tënde
- `lib/data.js`: emri, telefoni, WhatsApp, adresa, orari, mjekët, shërbimet, çmimet, vlerësimet.
- `public/icon-*.png`: ikonat.

## Vercel
1. `git init`, `git add .`, `git commit -m "first"`, `git push` në GitHub.
2. vercel.com → Add New → Project → zgjidh repon → Deploy.

## Në telefon
- iPhone: Safari → Share → Add to Home Screen.
- Android: Chrome → ⋮ → Install app.

## Hapi tjetër (databazë)
Terminet ruhen në pajisje. Për ruajtje të përbashkët ndrysho vetëm `lib/useAppointments.js` (p.sh. me Neon + API routes).
