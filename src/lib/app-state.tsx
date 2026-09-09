import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { translate, type Lang } from "./i18n";
import {
  INITIAL_BOOKINGS,
  INITIAL_NOTICES,
  type Booking,
  type LocalizedText,
  type Notice,
} from "./data";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  langChosen: boolean;
  confirmLang: () => void;
  t: (key: string) => string;
  loc: (text: LocalizedText) => string;
  bookings: Booking[];
  addBooking: (b: Omit<Booking, "id" | "token" | "status" | "stage" | "payment">) => Booking;
  cancelBooking: (id: string) => void;
  advanceStage: (id: string) => void;
  activeBooking: Booking | undefined;
  notices: Notice[];
  markAllRead: () => void;
  unreadCount: number;
};

const AppContext = createContext<Ctx | null>(null);

const LANG_KEY = "km_lang";

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [langChosen, setLangChosen] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [notices, setNotices] = useState<Notice[]>(INITIAL_NOTICES);

  useEffect(() => {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "hi" || saved === "ml") {
      setLangState(saved);
      setLangChosen(true);
    }
  }, []);

  const value = useMemo<Ctx>(() => {
    const upcoming = bookings.filter((b) => b.status === "upcoming");
    return {
      lang,
      setLang: setLangState,
      langChosen,
      confirmLang: () => {
        localStorage.setItem(LANG_KEY, lang);
        setLangChosen(true);
      },
      t: (key) => translate(lang, key),
      loc: (text) => text[lang],
      bookings,
      addBooking: (b) => {
        const letter = String.fromCharCode(65 + (bookings.length % 6));
        const created: Booking = {
          ...b,
          id: `b${Date.now()}`,
          token: `${letter}-${String(40 + bookings.length * 3).padStart(3, "0")}`,
          status: "upcoming",
          stage: 0,
          payment: "pending",
        };
        setBookings((prev) => [created, ...prev]);
        return created;
      },
      cancelBooking: (id) =>
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status: "cancelled", stage: 0 } : b)),
        ),
      advanceStage: (id) =>
        setBookings((prev) =>
          prev.map((b) => {
            if (b.id !== id) return b;
            const stage = Math.min(4, b.stage + 1) as Booking["stage"];
            return stage === 4
              ? { ...b, stage, status: "completed", payment: "paid", amount: b.quantity * 2320 }
              : { ...b, stage };
          }),
        ),
      activeBooking: upcoming[upcoming.length - 1] ?? upcoming[0],
      notices,
      markAllRead: () => setNotices((prev) => prev.map((n) => ({ ...n, read: true }))),
      unreadCount: notices.filter((n) => !n.read).length,
    };
  }, [lang, langChosen, bookings, notices]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppStateProvider");
  return ctx;
}
