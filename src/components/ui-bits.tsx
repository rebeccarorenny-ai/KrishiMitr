import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Users } from "lucide-react";
import type { Centre } from "@/lib/data";
import { useApp } from "@/lib/app-state";

export function SectionHeading({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <h2 className="text-sm font-bold uppercase tracking-wide text-muted-foreground">{title}</h2>
      {action}
    </div>
  );
}

export function StatusPill({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "good" | "warn" | "bad";
}) {
  const tones = {
    neutral: "bg-secondary text-secondary-foreground",
    good: "bg-primary/12 text-primary",
    warn: "bg-accent text-accent-foreground",
    bad: "bg-destructive/12 text-destructive",
  } as const;
  return (
    <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function CentreCard({ centre }: { centre: Centre }) {
  const { t, loc } = useApp();
  const load = Math.round((centre.bookedToday / centre.capacityToday) * 100);
  const busy = load > 90;

  return (
    <article className="rounded-2xl border border-border bg-card p-4">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <h3 className="text-[15px] font-bold leading-snug text-foreground">{loc(centre.name)}</h3>
          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {loc(centre.place)} · {centre.distanceKm} {t("km")}
            </span>
          </p>
        </div>
        <StatusPill tone={busy ? "bad" : "good"}>{busy ? t("full") : t("open")}</StatusPill>
      </div>

      <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-secondary/70 py-2">
          <dt className="text-[10px] font-semibold uppercase text-muted-foreground">
            {t("liveQueue")}
          </dt>
          <dd className="flex items-center justify-center gap-1 text-sm font-bold text-foreground">
            <Users className="size-3.5" aria-hidden="true" />
            {centre.queueLength}
          </dd>
        </div>
        <div className="rounded-xl bg-secondary/70 py-2">
          <dt className="text-[10px] font-semibold uppercase text-muted-foreground">
            {t("nowServing")}
          </dt>
          <dd className="text-sm font-bold text-foreground">#{centre.nowServing}</dd>
        </div>
        <div className="rounded-xl bg-secondary/70 py-2">
          <dt className="text-[10px] font-semibold uppercase text-muted-foreground">
            {t("time")}
          </dt>
          <dd className="flex items-center justify-center gap-1 text-[13px] font-bold text-foreground">
            <Clock className="size-3.5" aria-hidden="true" />
            {centre.openFrom}
          </dd>
        </div>
      </dl>

      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
        <div
          className={`h-full rounded-full ${busy ? "bg-destructive" : "bg-primary"}`}
          style={{ width: `${load}%` }}
        />
      </div>

      <Link
        to="/book/$centreId"
        params={{ centreId: centre.id }}
        className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        {t("bookHere")}
      </Link>
    </article>
  );
}
