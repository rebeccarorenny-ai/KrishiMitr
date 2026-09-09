import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarPlus, ChevronRight, Wheat } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { StatusPill } from "@/components/ui-bits";
import { useApp } from "@/lib/app-state";
import { centreById, cropById, formatDate } from "@/lib/data";

export const Route = createFileRoute("/bookings")({
  head: () => ({
    meta: [
      { title: "My procurement bookings — KrishiMitra" },
      {
        name: "description",
        content:
          "See upcoming, completed and cancelled procurement slot bookings with token numbers and payment status.",
      },
      { property: "og:title", content: "My procurement bookings — KrishiMitra" },
      {
        property: "og:description",
        content: "Token numbers, slot times and payment status for every procurement booking.",
      },
    ],
  }),
  component: BookingsPage,
});

const TABS = ["upcoming", "completed", "cancelled"] as const;

function BookingsPage() {
  const { t, loc, lang, bookings, cancelBooking } = useApp();
  const [tab, setTab] = useState<(typeof TABS)[number]>("upcoming");
  const list = bookings.filter((b) => b.status === tab);

  return (
    <AppShell title={t("bookings")}>
      <div className="flex rounded-2xl bg-secondary p-1">
        {TABS.map((tb) => (
          <button
            key={tb}
            onClick={() => setTab(tb)}
            aria-pressed={tab === tb}
            className={`flex-1 rounded-xl py-2.5 text-xs font-bold transition-colors ${
              tab === tb ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
            }`}
          >
            {t(tb)}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-border p-8 text-center">
          <Wheat className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
          <p className="mt-3 text-sm font-bold text-foreground">{t("noBookings")}</p>
          <p className="mt-1 text-xs text-muted-foreground">{t("noBookingsSub")}</p>
          <Link
            to="/centres"
            className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground"
          >
            <CalendarPlus className="size-4" aria-hidden="true" />
            {t("bookSlot")}
          </Link>
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {list.map((b) => {
            const centre = centreById(b.centreId);
            return (
              <li key={b.id} className="rounded-2xl border border-border bg-card p-4">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-bold text-foreground">
                      {loc(centre.name)}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {loc(cropById(b.cropId).name)} · {b.quantity} q ·{" "}
                      {formatDate(b.date, lang)}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{b.slot}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-black leading-none text-primary">{b.token}</p>
                    <div className="mt-2">
                      <StatusPill
                        tone={
                          b.status === "completed"
                            ? "good"
                            : b.status === "cancelled"
                              ? "bad"
                              : "warn"
                        }
                      >
                        {t(b.status)}
                      </StatusPill>
                    </div>
                  </div>
                </div>

                {b.status === "completed" && (
                  <p className="mt-3 rounded-xl bg-primary/10 px-3 py-2 text-xs font-bold text-primary">
                    {t("paid")}: ₹{(b.amount ?? 0).toLocaleString("en-IN")}
                  </p>
                )}

                {b.status === "upcoming" && (
                  <div className="mt-3 flex gap-2">
                    <Link
                      to="/track"
                      className="flex min-h-11 flex-1 items-center justify-center gap-1 rounded-xl bg-primary text-xs font-bold text-primary-foreground"
                    >
                      {t("track")}
                      <ChevronRight className="size-4" aria-hidden="true" />
                    </Link>
                    <button
                      onClick={() => cancelBooking(b.id)}
                      className="min-h-11 flex-1 rounded-xl border border-border text-xs font-bold text-destructive"
                    >
                      {t("cancelBooking")}
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </AppShell>
  );
}
