import type { Lang } from "./i18n";

export type LocalizedText = Record<Lang, string>;

export type Centre = {
  id: string;
  name: LocalizedText;
  place: LocalizedText;
  distanceKm: number;
  openFrom: string;
  openTo: string;
  crops: string[];
  officer: string;
  phone: string;
  queueLength: number;
  nowServing: number;
  capacityToday: number;
  bookedToday: number;
};

export type Crop = {
  id: string;
  name: LocalizedText;
  msp: number;
  trend: "up" | "flat" | "down";
};

export const CROPS: Crop[] = [
  { id: "paddy", name: { en: "Paddy", hi: "धान", ml: "നെല്ല്" }, msp: 2320, trend: "up" },
  { id: "wheat", name: { en: "Wheat", hi: "गेहूँ", ml: "ഗോതമ്പ്" }, msp: 2425, trend: "flat" },
  { id: "copra", name: { en: "Copra", hi: "खोपरा", ml: "കൊപ്ര" }, msp: 11160, trend: "up" },
  { id: "maize", name: { en: "Maize", hi: "मक्का", ml: "ചോളം" }, msp: 2225, trend: "down" },
  { id: "groundnut", name: { en: "Groundnut", hi: "मूँगफली", ml: "നിലക്കടല" }, msp: 6783, trend: "flat" },
];

export const CENTRES: Centre[] = [
  {
    id: "c1",
    name: {
      en: "Supplyco Procurement Centre, Palakkad",
      hi: "सप्लाईको खरीद केंद्र, पलक्कड़",
      ml: "സപ്ലൈകോ സംഭരണ കേന്ദ്രം, പാലക്കാട്",
    },
    place: { en: "Chittur Road, Palakkad", hi: "चित्तूर रोड, पलक्कड़", ml: "ചിറ്റൂർ റോഡ്, പാലക്കാട്" },
    distanceKm: 3.2,
    openFrom: "08:00",
    openTo: "17:00",
    crops: ["paddy", "copra", "maize"],
    officer: "Anil Kumar M",
    phone: "1800 425 1550",
    queueLength: 14,
    nowServing: 26,
    capacityToday: 90,
    bookedToday: 61,
  },
  {
    id: "c2",
    name: {
      en: "Krishi Bhavan Paddy Depot, Alathur",
      hi: "कृषि भवन धान डिपो, अलाथूर",
      ml: "കൃഷി ഭവൻ നെല്ല് ഡിപ്പോ, ആലത്തൂർ",
    },
    place: { en: "Near Alathur Bus Stand", hi: "अलाथूर बस स्टैंड के पास", ml: "ആലത്തൂർ ബസ് സ്റ്റാൻഡിന് സമീപം" },
    distanceKm: 8.7,
    openFrom: "08:30",
    openTo: "16:30",
    crops: ["paddy", "groundnut"],
    officer: "Sujatha R",
    phone: "1800 425 1551",
    queueLength: 5,
    nowServing: 12,
    capacityToday: 60,
    bookedToday: 22,
  },
  {
    id: "c3",
    name: {
      en: "FCI Regional Mandi, Ottapalam",
      hi: "एफसीआई क्षेत्रीय मंडी, ओट्टापलम",
      ml: "എഫ്‌സി‌ഐ റീജണൽ മണ്ഡി, ഒറ്റപ്പാലം",
    },
    place: { en: "Mandi Road, Ottapalam", hi: "मंडी रोड, ओट्टापलम", ml: "മണ്ഡി റോഡ്, ഒറ്റപ്പാലം" },
    distanceKm: 15.4,
    openFrom: "07:30",
    openTo: "18:00",
    crops: ["paddy", "wheat", "maize", "groundnut"],
    officer: "Vivek Nair",
    phone: "1800 425 1552",
    queueLength: 31,
    nowServing: 48,
    capacityToday: 140,
    bookedToday: 139,
  },
  {
    id: "c4",
    name: {
      en: "Coconut Producer Federation Yard, Chittur",
      hi: "नारियल उत्पादक फेडरेशन यार्ड, चित्तूर",
      ml: "കേര ഉത്പാദക ഫെഡറേഷൻ യാർഡ്, ചിറ്റൂർ",
    },
    place: { en: "Tattamangalam, Chittur", hi: "तत्तमंगलम, चित्तूर", ml: "തത്തമംഗലം, ചിറ്റൂർ" },
    distanceKm: 21.9,
    openFrom: "09:00",
    openTo: "16:00",
    crops: ["copra"],
    officer: "Fathima Beevi",
    phone: "1800 425 1553",
    queueLength: 2,
    nowServing: 7,
    capacityToday: 45,
    bookedToday: 9,
  },
];

export const SLOTS = [
  { id: "s1", time: "08:00 – 09:00", left: 4 },
  { id: "s2", time: "09:00 – 10:00", left: 0 },
  { id: "s3", time: "10:00 – 11:00", left: 7 },
  { id: "s4", time: "11:00 – 12:00", left: 2 },
  { id: "s5", time: "14:00 – 15:00", left: 9 },
  { id: "s6", time: "15:00 – 16:00", left: 6 },
];

export const FARMER = {
  name: { en: "Ramesh Kuttan", hi: "रमेश कुट्टन", ml: "രമേശ് കുട്ടൻ" } as LocalizedText,
  id: "KL-PKD-2026-08841",
  village: { en: "Kannadi, Palakkad", hi: "कन्नाडी, पलक्कड़", ml: "കണ്ണാടി, പാലക്കാട്" } as LocalizedText,
  acres: 2.4,
  bank: "Kerala Gramin Bank ••••4127",
  phone: "+91 98470 11223",
};

export type Booking = {
  id: string;
  centreId: string;
  cropId: string;
  quantity: number;
  date: string;
  slot: string;
  token: string;
  status: "upcoming" | "completed" | "cancelled";
  stage: 0 | 1 | 2 | 3 | 4;
  payment: "paid" | "pending";
  amount?: number;
};

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: "b1",
    centreId: "c1",
    cropId: "paddy",
    quantity: 18,
    date: "2026-09-09",
    slot: "10:00 – 11:00",
    token: "A-032",
    status: "upcoming",
    stage: 1,
    payment: "pending",
  },
  {
    id: "b2",
    centreId: "c2",
    cropId: "groundnut",
    quantity: 6,
    date: "2026-09-14",
    slot: "09:00 – 10:00",
    token: "B-011",
    status: "upcoming",
    stage: 0,
    payment: "pending",
  },
  {
    id: "b3",
    centreId: "c3",
    cropId: "paddy",
    quantity: 24,
    date: "2026-08-27",
    slot: "08:00 – 09:00",
    token: "C-104",
    status: "completed",
    stage: 4,
    payment: "paid",
    amount: 55680,
  },
  {
    id: "b4",
    centreId: "c4",
    cropId: "copra",
    quantity: 3,
    date: "2026-08-11",
    slot: "15:00 – 16:00",
    token: "D-009",
    status: "cancelled",
    stage: 0,
    payment: "pending",
  },
];

export type Notice = {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  time: LocalizedText;
  kind: "queue" | "payment" | "alert" | "info";
  read: boolean;
};

export const INITIAL_NOTICES: Notice[] = [
  {
    id: "n1",
    kind: "queue",
    read: false,
    time: { en: "12 min ago", hi: "12 मिनट पहले", ml: "12 മിനിറ്റ് മുൻപ്" },
    title: { en: "Your turn is near", hi: "आपकी बारी नज़दीक है", ml: "നിങ്ങളുടെ ഊഴം അടുത്തു" },
    body: {
      en: "Token A-032 — 6 farmers ahead of you at Palakkad centre.",
      hi: "टोकन A-032 — पलक्कड़ केंद्र पर आपसे 6 किसान आगे हैं।",
      ml: "ടോക്കൺ A-032 — പാലക്കാട് കേന്ദ്രത്തിൽ 6 കർഷകർ മുൻപിൽ.",
    },
  },
  {
    id: "n2",
    kind: "payment",
    read: false,
    time: { en: "Yesterday", hi: "कल", ml: "ഇന്നലെ" },
    title: { en: "₹55,680 credited", hi: "₹55,680 जमा हुए", ml: "₹55,680 ക്രെഡിറ്റ് ചെയ്തു" },
    body: {
      en: "Payment for 24 quintals paddy reached Kerala Gramin Bank ••••4127.",
      hi: "24 क्विंटल धान का भुगतान केरल ग्रामीण बैंक ••••4127 में पहुँचा।",
      ml: "24 ക്വിന്റൽ നെല്ലിന്റെ പണം കേരള ഗ്രാമീൺ ബാങ്ക് ••••4127-ൽ എത്തി.",
    },
  },
  {
    id: "n3",
    kind: "alert",
    read: true,
    time: { en: "2 days ago", hi: "2 दिन पहले", ml: "2 ദിവസം മുൻപ്" },
    title: { en: "Rain alert for 11 Sep", hi: "11 सितंबर को बारिश की चेतावनी", ml: "സെപ്റ്റംബർ 11-ന് മഴ മുന്നറിയിപ്പ്" },
    body: {
      en: "Cover your produce. Ottapalam mandi may reduce slots that day.",
      hi: "अपनी फसल ढकें। उस दिन ओट्टापलम मंडी स्लॉट कम कर सकती है।",
      ml: "വിളവ് മറയ്ക്കുക. ആ ദിവസം ഒറ്റപ്പാലം മണ്ഡിയിൽ സ്ലോട്ടുകൾ കുറയാം.",
    },
  },
  {
    id: "n4",
    kind: "info",
    read: true,
    time: { en: "5 days ago", hi: "5 दिन पहले", ml: "5 ദിവസം മുൻപ്" },
    title: { en: "Paddy MSP revised to ₹2,320", hi: "धान MSP ₹2,320 हुआ", ml: "നെല്ല് MSP ₹2,320 ആയി" },
    body: {
      en: "New support price applies to all procurement from this season.",
      hi: "नया समर्थन मूल्य इस सीजन की सभी खरीद पर लागू है।",
      ml: "ഈ സീസണിലെ എല്ലാ സംഭരണത്തിനും പുതിയ വില ബാധകം.",
    },
  },
];

export const DATE_OPTIONS = [
  { value: "2026-09-09", day: { en: "Wed", hi: "बुध", ml: "ബുധൻ" }, num: "09", month: "Sep" },
  { value: "2026-09-10", day: { en: "Thu", hi: "गुरु", ml: "വ്യാഴം" }, num: "10", month: "Sep" },
  { value: "2026-09-11", day: { en: "Fri", hi: "शुक्र", ml: "വെള്ളി" }, num: "11", month: "Sep" },
  { value: "2026-09-12", day: { en: "Sat", hi: "शनि", ml: "ശനി" }, num: "12", month: "Sep" },
  { value: "2026-09-14", day: { en: "Mon", hi: "सोम", ml: "തിങ്കൾ" }, num: "14", month: "Sep" },
  { value: "2026-09-15", day: { en: "Tue", hi: "मंगल", ml: "ചൊവ്വ" }, num: "15", month: "Sep" },
];

export function centreById(id: string) {
  return CENTRES.find((c) => c.id === id)!;
}
export function cropById(id: string) {
  return CROPS.find((c) => c.id === id)!;
}
export function formatDate(iso: string, lang: Lang) {
  const d = new Date(iso + "T00:00:00");
  const locale = lang === "hi" ? "hi-IN" : lang === "ml" ? "ml-IN" : "en-IN";
  return d.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });
}
