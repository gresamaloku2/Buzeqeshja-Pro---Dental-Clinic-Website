export const CLINIC = {
  name: "Klinika Dentare Buzëqeshja",
  short: "Buzëqeshja",
  phone: "+383 44 123 456",
  wa: "38344123456", // ndrysho me numrin real
  address: "Rr. Nëna Terezë, Prishtinë (ndrysho adresën)",
  maps: "https://www.google.com/maps/search/?api=1&query=Prishtine+klinika+dentare",
};

// Ndrysho me shifrat reale të klinikës.
export const STATS = [["12+", "vjet përvojë"], ["5000+", "pacientë"], ["4.9★", "vlerësim"]];

// d = dita e javës (0 = e diel), o = hapet, c = mbyllet
export const WEEK = [
  { d: 1, n: "E hënë", o: 9, c: 18 },
  { d: 2, n: "E martë", o: 9, c: 18 },
  { d: 3, n: "E mërkurë", o: 9, c: 18 },
  { d: 4, n: "E enjte", o: 9, c: 18 },
  { d: 5, n: "E premte", o: 9, c: 18 },
  { d: 6, n: "E shtunë", o: 9, c: 14 },
  { d: 0, n: "E diel", o: null, c: null },
];
export const dayHours = (dow) => WEEK.find((w) => w.d === dow);
export const hoursFor = (d) => {
  const w = dayHours(d.getDay());
  if (!w || w.o == null) return [];
  return Array.from({ length: w.c - w.o }, (_, i) => `${String(w.o + i).padStart(2, "0")}:00`);
};

export const DOCTORS = [
  { id: "d1", name: "Dr. Arta Krasniqi", role: "Stomatologe e përgjithshme", years: 12, langs: "Shqip, Anglisht", days: [1, 2, 3, 4, 5], bio: "Merret me kontrolle, mbushje dhe pastrim. Njihet për qasjen e qetë me pacientët që kanë frikë nga dentisti." },
  { id: "d2", name: "Dr. Besnik Hoti", role: "Endodont (trajtim kanali)", years: 15, langs: "Shqip, Gjermanisht", days: [1, 3, 5, 6], bio: "Specialist i trajtimit të kanalit. Qëllimi i tij është që dhëmbi të shpëtohet kudo që është e mundur." },
  { id: "d3", name: "Dr. Drita Gashi", role: "Ortodonte dhe estetikë", years: 9, langs: "Shqip, Anglisht", days: [2, 4, 5, 6], bio: "Drejton dhëmbët dhe bën bardhim e kurora qeramike, me synim një buzëqeshje natyrale." },
];

export const CATS = ["Kontroll dhe parandalim", "Trajtime", "Estetikë dhe ortodonci"];

// Çmimet janë shembull; ndryshoji sipas klinikës.
export const SERVICES = [
  { id: "s1", cat: CATS[0], name: "Kontroll + këshillim", min: 30, price: 0, docs: ["d1", "d2", "d3"],
    short: "Ekzaminim i plotë dhe plan trajtimi.",
    long: "Mjeku kontrollon dhëmbët, mishrat dhe kafshimin, dhe të shpjegon qartë çfarë duhet dhe sa kushton para se të fillojë çdo trajtim. Falas për pacient të ri.",
    steps: ["Bisedë për gjendjen dhe dhimbjet", "Ekzaminim i dhëmbëve dhe mishrave", "Plan trajtimi me çmim të qartë"],
    tip: "Ço me vete listën e ilaçeve që merr." },
  { id: "s2", cat: CATS[0], name: "Pastrim tartari", min: 40, price: 25, docs: ["d1", "d3"],
    short: "Pastrim me ultratinguj dhe lustrim.",
    long: "Tartari grumbullohet edhe kur pastron dhëmbët mirë dhe shkakton gjakderdhje të mishrave. Pastrimi e heq atë dhe i lë dhëmbët të lëmuar.",
    steps: ["Heqja e tartarit me ultratinguj", "Pastrimi i njollave të kafesë dhe çajit", "Lustrim dhe këshilla për kujdes në shtëpi"],
    tip: "Rekomandohet çdo gjashtë muaj." },
  { id: "s9", cat: CATS[0], name: "Dhimbje urgjente", min: 30, price: 15, docs: ["d1", "d2"],
    short: "Kontroll i shpejtë dhe qetësim i dhimbjes.",
    long: "Për dhimbje të fortë, fryrje ose dhëmb të thyer. Gjejmë shkakun, e qetësojmë dhimbjen dhe të propozojmë trajtimin e duhur.",
    steps: ["Pyetje të shpejta për simptomat", "Ekzaminim dhe, nëse duhet, rentgen", "Qetësim i dhimbjes dhe plan i vazhdimit"],
    tip: "Nëse ke fryrje me ethe, thirr 112." },
  { id: "s3", cat: CATS[1], name: "Mbushje (kariesi)", min: 45, price: 30, docs: ["d1", "d2"],
    short: "Mbushje estetike me material të bardhë.",
    long: "Kariesi hiqet plotësisht dhe dhëmbi rindërtohet me material që përputhet me ngjyrën e dhëmbit tënd.",
    steps: ["Anestezi lokale", "Heqja e kariesit", "Mbushja dhe rregullimi i kafshimit"],
    tip: "Mos ha për një orë pas mbushjes." },
  { id: "s4", cat: CATS[1], name: "Trajtim kanali", min: 90, price: 80, docs: ["d2"],
    short: "Shpëton dhëmbin kur nervi është i infektuar.",
    long: "Kur infeksioni arrin te nervi, trajtimi i kanalit e heq infeksionin dhe të lejon ta mbash dhëmbin në vend të ta nxjerrësh.",
    steps: ["Anestezi dhe hapja e dhëmbit", "Pastrimi dhe mbyllja e kanaleve", "Mbushje e përkohshme ose e përhershme"],
    tip: "Pas trajtimit mund të ndjesh pak ndjeshmëri për disa ditë." },
  { id: "s5", cat: CATS[1], name: "Nxjerrje dhëmbi", min: 30, price: 25, docs: ["d1", "d2"],
    short: "Me anestezi lokale, pa dhimbje.",
    long: "Kur dhëmbi nuk mund të shpëtohet, nxirret me kujdes. Të japim udhëzime të qarta për shërimin.",
    steps: ["Anestezi lokale", "Nxjerrja e dhëmbit", "Udhëzime për shërimin"],
    tip: "Mos pi me kamish dhe mos pështyj fort për 24 orë." },
  { id: "s6", cat: CATS[2], name: "Bardhim profesional", min: 60, price: 120, docs: ["d1", "d3"],
    short: "Dhëmbë më të bardhë në një seancë.",
    long: "Bardhim i sigurt nën kontrollin e mjekut, që ndriçon dhëmbët disa nuanca pa i dëmtuar.",
    steps: ["Pastrimi dhe mbrojtja e mishrave", "Aplikimi i xhelit dhe aktivizimi", "Fluorizim për të ulur ndjeshmërinë"],
    tip: "Për dy ditë shmang kafenë, çajin dhe verën e kuqe." },
  { id: "s7", cat: CATS[2], name: "Kurorë qeramike", min: 60, price: 150, docs: ["d1", "d3"],
    short: "Kurorë që duket si dhëmb i vërtetë.",
    long: "Kurora mbulon dhe forcon një dhëmb të dobësuar ose të dëmtuar, me pamje dhe ngjyrë natyrale.",
    steps: ["Përgatitja e dhëmbit dhe matja", "Kurora e përkohshme", "Vendosja e kurorës përfundimtare"],
    tip: "Seanca e dytë bëhet pas disa ditësh." },
  { id: "s8", cat: CATS[2], name: "Konsultë për aparat ortodontik", min: 30, price: 0, docs: ["d3"],
    short: "Vlerësim dhe plan për drejtimin e dhëmbëve.",
    long: "Ortodontja vlerëson kafshimin dhe të tregon cilat opsione ke, sa zgjat trajtimi dhe sa kushton.",
    steps: ["Ekzaminim dhe fotografi", "Diskutim i opsioneve", "Plan dhe çmim i qartë"],
    tip: "Funksionon për të rritur dhe për fëmijë mbi 8 vjeç." },
];

export const FAQ = [
  ["Sa kushton kontrolli i parë?", "Kontrolli dhe këshillimi për pacient të ri janë falas."],
  ["A dhemb trajtimi?", "Punojmë me anestezi lokale, kështu që trajtimet bëhen pa dhimbje."],
  ["Sa shpesh duhet të vij?", "Çdo gjashtë muaj për kontroll dhe pastrim."],
  ["Si e ndryshoj ose e anuloj terminin?", "Te “Terminet” shtyp “Ndrysho” ose “Anulo”, ose na shkruaj në WhatsApp."],
  ["A pranoni pacientë me urgjencë?", "Po. Përdor “Triazh” ose thirr numrin tonë dhe të gjejmë orë të lirë."],
];

// Shembuj. Zëvendësoji me vlerësime reale të pacientëve.
export const REVIEWS = [
  ["Arbnorë K.", "Kisha frikë nga dentisti, por Dr. Arta më qetësoi dhe nuk ndjeva asgjë."],
  ["Liridon M.", "Rezervova online në pesë minuta dhe më pritën fiks në orë."],
  ["Fjolla S.", "Bardhimi doli shumë natyral. E rekomandoj."],
];

const DAYN = ["e diel","e hënë","e martë","e mërkurë","e enjte","e premte","e shtunë"];
export const allDays = (n = 14) => Array.from({ length: n }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return d; }).filter((d) => d.getDay() !== 0);
export const dayKey = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
export const dayLabel = (d) => `${DAYN[d.getDay()]} ${d.getDate()}.${d.getMonth() + 1}`;
export const euro = (x) => (x === 0 ? "Falas" : `${x.toFixed(0)} €`);
export const service = (id) => SERVICES.find((s) => s.id === id);
export const doctor = (id) => DOCTORS.find((d) => d.id === id);
export const initials = (name) => name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("");

// Simulim: disa orë janë “të zëna” nga pacientë të tjerë (deri sa të ketë databazë).
function busy(docId, dk, h) {
  const s = docId + dk + h;
  let x = 0;
  for (let i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) % 97;
  return x % 4 === 0;
}

// Kthen mjekun e lirë për një shërbim, ditë dhe orë (ose null).
export function freeDoctor(sid, did, d, h, mine) {
  const dk = dayKey(d);
  const svc = service(sid);
  const pool = did && did !== "any" ? [did] : svc.docs;
  return pool.find((id) =>
    svc.docs.includes(id) &&
    doctor(id).days.includes(d.getDay()) &&
    !busy(id, dk, h) &&
    !mine.some((a) => a.did === id && a.dk === dk && a.h === h)
  ) || null;
}
