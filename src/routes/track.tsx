import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, Check, MapPin, Phone, Radio, Users } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StatusPill } from "@/components/ui-bits";
import { useApp } from "@/lib/app-state";
import { centreById, cropById, formatDate } from "@/lib/data";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Live queue & token tracking — KrishiMitra" },
      {
        name: "description",
        content:
          "Follow the live queue at your procurement centre: token position, estimated wait, weighing, quality check and payment slip.",
      },
      { property: "og:title", content: "Live queue & token tracking — KrishiMitra" },
      {
        property: "og:description",
        content: "Track your token position and each procurement stage in real time.",
      },
    ],
  }),
  component: TrackPage,
});

function TrackPage() {
  const { t, loc, lang, activeBooking, advanceStage } = useApp();

  if (!activeBooking) {
    return (
      <AppShell title={t("track")}>
        <div className="mt-10 rounded-3xl border border-dashed border-border p-8 text-center">
          <Radio className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
          <p className="mt-3 text-sm font-bold text-foreground">{t("noBookings")}</p>
          <p className="mt-1 text-xs text-muted-foreground">{t("noBookingsSub")}</p>
          <Link
            to="/centres"
            className="mt-5 inline-flex min-h-12 items-center rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground"
          >
            {t("bookSlot")}
          </Link>
        </div>
      </AppShell>
    );
  }

  const centre = centreById(activeBooking.centreId);
  const ahead = Math.max(0, centre.queueLength - 8 - activeBooking.stage * 2);
  const stages = [t("checkIn"), t("weighing"), t("quality"), t("payment")];

  return (
    <AppShell title={t("liveQueue")}>
      <section className="rounded-3xl border border-border bg-card p-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {t("tokenNumber")}
        </p>
        <p className="mt-1 text-5xl font-black tracking-tight text-primary">
          {activeBooking.token}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          {loc(centre.name)} · {formatDate(activeBooking.date, lang)} · {activeBooking.slot}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2">
          <div className="rounded-2xl bg-secondary/70 py-3">
            <p className="text-[10px] uppercase text-muted-foreground">{t("nowServing")}</p>
            <p className="text-lg font-bold text-foreground">#{centre.nowServing}</p>
          </div>
          <div className="rounded-2xl bg-secondary/70 py-3">
            <p className="text-[10px] uppercase text-muted-foreground">{t("yourPosition")}</p>
            <p className="flex items-center justify-center gap-1 text-lg font-bold text-foreground">
              <Users className="size-4" aria-hidden="true" />
              {ahead + 1}
            </p>
          </div>
          <div className="rounded-2xl bg-secondary/70 py-3">
            <p className="text-[10px] uppercase text-muted-foreground">{t("estWait")}</p>
            <p className="text-lg font-bold text-foreground">
              {ahead * 7} {t("minutes")}
            </p>
          </div>
        </div>

        <p className="mt-3 text-xs font-semibold text-muted-foreground">
          {ahead} {t("aheadOfYou")}
        </p>
      </section>

      <section className="mt-5 rounded-3xl border border-border bg-card p-5">
        <h2 className="text-sm font-bold text-foreground">{t("queueStatus")}</h2>
        <ol className="mt-4 space-y-4">
          {stages.map((label, i) => {
            const done = activeBooking.stage > i;
            const current = activeBooking.stage === i;
            return (
              <li key={label} className="flex items-start gap-3">
                <span
                  className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold ${
                    done
                      ? "bg-primary text-primary-foreground"
                      : current
                        ? "bg-accent text-accent-foreground ring-2 ring-primary"
                        : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {done ? <Check className="size-4" aria-hidden="true" /> : i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-foreground">{label}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {t("stage")} {i + 1} / 4
                  </p>
                </div>
                {current && <StatusPill tone="warn">{t("next")}</StatusPill>}
              </li>
            );
          })}
        </ol>

        <button
          onClick={() => advanceStage(activeBooking.id)}
          className="mt-5 flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground"
        >
          <BadgeCheck className="size-4" aria-hidden="true" />
          {activeBooking.stage === 0 ? t("markArrived") : t("next")}
        </button>
      </section>

      <section className="mt-5 rounded-3xl border border-border bg-card p-5">
        <p className="text-xs font-semibold uppercase text-muted-foreground">{t("officer")}</p>
        <p className="mt-1 text-sm font-bold text-foreground">{centre.officer}</p>
        <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="size-3.5" aria-hidden="true" />
          {loc(centre.place)}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {loc(cropById(activeBooking.cropId).name)} · {activeBooking.quantity} q
        </p>
        <a
          href={`tel:${centre.phone.replace(/\s/g, "")}`}
          className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border text-sm font-bold text-primary"
        >
          <Phone className="size-4" aria-hidden="true" />
          {centre.phone}
        </a>
      </section>
    </AppShell>
  );
}
