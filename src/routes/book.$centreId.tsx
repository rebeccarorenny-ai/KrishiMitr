import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { CheckCircle2, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/lib/app-state";
import { CROPS, DATE_OPTIONS, SLOTS, centreById, cropById, formatDate } from "@/lib/data";

export const Route = createFileRoute("/book/$centreId")({
  head: () => ({
    meta: [
      { title: "Book a procurement slot — KrishiMitra" },
      {
        name: "description",
        content:
          "Choose your crop, quantity, date and time slot to reserve a digital token at a government purchase centre.",
      },
      { property: "og:title", content: "Book a procurement slot — KrishiMitra" },
      {
        property: "og:description",
        content: "Pick crop, quantity, date and time slot and get a digital token instantly.",
      },
    ],
  }),
  component: BookPage,
});

function BookPage() {
  const { centreId } = useParams({ from: "/book/$centreId" });
  const { t, loc, lang, addBooking } = useApp();
  const centre = centreById(centreId);
  const crops = CROPS.filter((c) => centre.crops.includes(c.id));

  const [cropId, setCropId] = useState(crops[0]?.id ?? "paddy");
  const [qty, setQty] = useState(10);
  const [date, setDate] = useState(DATE_OPTIONS[0]?.value ?? "2026-09-09");
  const [slot, setSlot] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);

  if (token) {
    return (
      <AppShell title={t("bookingConfirmed")} showBack>
        <div className="rounded-3xl border border-border bg-card p-6 text-center">
          <CheckCircle2 className="mx-auto size-12 text-primary" aria-hidden="true" />
          <h2 className="mt-3 text-xl font-extrabold text-foreground">{t("bookingConfirmed")}</h2>
          <p className="mt-1 text-xs text-muted-foreground">{t("bookingConfirmedSub")}</p>
          <p className="mt-5 text-xs font-semibold uppercase text-muted-foreground">
            {t("tokenNumber")}
          </p>
          <p className="text-5xl font-black tracking-tight text-primary">{token}</p>

          <dl className="mt-5 space-y-2 rounded-2xl bg-secondary/70 p-4 text-left text-sm">
            {[
              [t("centre"), loc(centre.name)],
              [t("crop"), `${loc(cropById(cropId).name)} · ${qty} q`],
              [t("date"), formatDate(date, lang)],
              [t("time"), slot ?? ""],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="text-right font-bold text-foreground">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex gap-2">
            <Link
              to="/track"
              className="flex min-h-12 flex-1 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground"
            >
              {t("viewQueue")}
            </Link>
            <Link
              to="/bookings"
              className="flex min-h-12 flex-1 items-center justify-center rounded-xl border border-border text-sm font-bold text-foreground"
            >
              {t("done")}
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title={t("bookSlot")} showBack>
      <p className="text-sm font-bold text-foreground">{loc(centre.name)}</p>
      <p className="text-xs text-muted-foreground">
        {loc(centre.place)} · {centre.distanceKm} {t("km")}
      </p>

      <h2 className="mt-6 text-sm font-bold text-foreground">{t("selectCrop")}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {crops.map((c) => (
          <button
            key={c.id}
            onClick={() => setCropId(c.id)}
            aria-pressed={cropId === c.id}
            className={`rounded-2xl border-2 px-4 py-3 text-left ${
              cropId === c.id ? "border-primary bg-primary/10" : "border-border bg-card"
            }`}
          >
            <span className="block text-sm font-bold text-foreground">{loc(c.name)}</span>
            <span className="block text-[11px] text-muted-foreground">
              ₹{c.msp.toLocaleString("en-IN")} / {t("perQuintal")}
            </span>
          </button>
        ))}
      </div>

      <h2 className="mt-6 text-sm font-bold text-foreground">{t("quantity")}</h2>
      <div className="mt-3 flex items-center gap-4 rounded-2xl border border-border bg-card p-3">
        <button
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          aria-label="Decrease quantity"
          className="grid size-12 place-items-center rounded-xl bg-secondary text-foreground"
        >
          <Minus className="size-5" aria-hidden="true" />
        </button>
        <p className="flex-1 text-center text-2xl font-black text-foreground">{qty}</p>
        <button
          onClick={() => setQty((q) => Math.min(120, q + 1))}
          aria-label="Increase quantity"
          className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground"
        >
          <Plus className="size-5" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        ≈ ₹{(qty * cropById(cropId).msp).toLocaleString("en-IN")}
      </p>

      <h2 className="mt-6 text-sm font-bold text-foreground">{t("selectDate")}</h2>
      <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1">
        {DATE_OPTIONS.map((d) => (
          <button
            key={d.value}
            onClick={() => setDate(d.value)}
            aria-pressed={date === d.value}
            className={`min-w-16 shrink-0 rounded-2xl border-2 py-3 text-center ${
              date === d.value ? "border-primary bg-primary/10" : "border-border bg-card"
            }`}
          >
            <span className="block text-[11px] text-muted-foreground">{loc(d.day)}</span>
            <span className="block text-lg font-black text-foreground">{d.num}</span>
            <span className="block text-[10px] text-muted-foreground">{d.month}</span>
          </button>
        ))}
      </div>

      <h2 className="mt-6 text-sm font-bold text-foreground">{t("selectSlot")}</h2>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {SLOTS.map((s) => {
          const full = s.left === 0;
          return (
            <button
              key={s.id}
              disabled={full}
              onClick={() => setSlot(s.time)}
              aria-pressed={slot === s.time}
              className={`rounded-2xl border-2 px-3 py-3 text-left ${
                full
                  ? "border-border bg-secondary/60 opacity-60"
                  : slot === s.time
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card"
              }`}
            >
              <span className="block text-[13px] font-bold text-foreground">{s.time}</span>
              <span className="block text-[11px] text-muted-foreground">
                {full ? t("full") : `${s.left} ${t("slotsLeft")}`}
              </span>
            </button>
          );
        })}
      </div>

      <button
        disabled={!slot}
        onClick={() => {
          const created = addBooking({ centreId, cropId, quantity: qty, date, slot: slot! });
          setToken(created.token);
        }}
        className="mt-7 min-h-14 w-full rounded-2xl bg-primary text-base font-bold text-primary-foreground disabled:opacity-40"
      >
        {t("confirmBooking")}
      </button>
    </AppShell>
  );
}
