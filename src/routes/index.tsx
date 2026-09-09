import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarPlus,
  HelpCircle,
  MapPinned,
  Minus,
  QrCode,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { CentreCard, SectionHeading, StatusPill } from "@/components/ui-bits";
import { useApp } from "@/lib/app-state";
import { CENTRES, CROPS, FARMER, centreById, cropById } from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KrishiMitra — Book your government procurement slot" },
      {
        name: "description",
        content:
          "Book a paddy, copra or wheat procurement slot, get a digital token, and track the live queue at your nearest government purchase centre.",
      },
      { property: "og:title", content: "KrishiMitra — Book your procurement slot" },
      {
        property: "og:description",
        content:
          "Digital token booking and live queue tracking for Indian farmers at government purchase centres.",
      },
    ],
  }),
  component: HomePage,
});

const QUICK = [
  { to: "/centres", key: "bookSlot", sub: "bookSlotSub", Icon: CalendarPlus, primary: true },
  { to: "/centres", key: "findCentre", sub: "findCentreSub", Icon: MapPinned, primary: false },
  { to: "/track", key: "mySlip", sub: "mySlipSub", Icon: QrCode, primary: false },
  { to: "/help", key: "help", sub: "helpSub", Icon: HelpCircle, primary: false },
] as const;

function HomePage() {
  const { t, loc, activeBooking } = useApp();
  const centre = activeBooking ? centreById(activeBooking.centreId) : undefined;
  const ahead = centre ? Math.max(1, centre.queueLength - 8) : 0;

  return (
    <AppShell>
      <p className="text-sm text-muted-foreground">{t("greeting")},</p>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <h1 className="truncate text-2xl font-extrabold tracking-tight text-foreground">
          {loc(FARMER.name)}
        </h1>
        <StatusPill>
          {t("farmerId")}: {FARMER.id.slice(-5)}
        </StatusPill>
      </div>

      {activeBooking && centre && (
        <section className="mt-5 overflow-hidden rounded-3xl bg-primary text-primary-foreground">
          <div className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wide opacity-80">
              {t("yourToken")}
            </p>
            <div className="mt-1 flex items-end justify-between gap-3">
              <p className="text-4xl font-black tracking-tight">{activeBooking.token}</p>
              <p className="text-right text-xs leading-snug opacity-90">
                {loc(centre.name).split(",")[0]}
                <br />
                {activeBooking.slot}
              </p>
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-primary-foreground/12 p-3 text-center">
              <div>
                <dt className="text-[10px] uppercase opacity-80">{t("nowServing")}</dt>
                <dd className="text-base font-bold">#{centre.nowServing}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase opacity-80">{t("aheadOfYou")}</dt>
                <dd className="flex items-center justify-center gap-1 text-base font-bold">
                  <Users className="size-3.5" aria-hidden="true" />
                  {ahead}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase opacity-80">{t("estWait")}</dt>
                <dd className="text-base font-bold">
                  {ahead * 7} {t("minutes")}
                </dd>
              </div>
            </dl>
            <Link
              to="/track"
              className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-card text-sm font-bold text-primary"
            >
              {t("viewQueue")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      <ul className="mt-6 grid grid-cols-2 gap-3">
        {QUICK.map(({ to, key, sub, Icon, primary }) => (
          <li key={key}>
            <Link
              to={to}
              className={`flex h-full min-h-28 flex-col justify-between rounded-2xl border p-4 transition-colors ${
                primary
                  ? "border-primary/30 bg-primary/10 hover:bg-primary/15"
                  : "border-border bg-card hover:bg-secondary"
              }`}
            >
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <span>
                <span className="block text-sm font-bold text-foreground">{t(key)}</span>
                <span className="block text-[11px] leading-snug text-muted-foreground">
                  {t(sub)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-7">
        <SectionHeading title={t("todayPrices")} />
        <ul className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1">
          {CROPS.map((c) => {
            const Trend =
              c.trend === "up" ? TrendingUp : c.trend === "down" ? TrendingDown : Minus;
            return (
              <li
                key={c.id}
                className="min-w-36 shrink-0 rounded-2xl border border-border bg-card p-3"
              >
                <p className="text-xs font-semibold text-muted-foreground">{loc(c.name)}</p>
                <p className="mt-1 text-lg font-extrabold text-foreground">
                  ₹{c.msp.toLocaleString("en-IN")}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[10px] text-muted-foreground">
                  <Trend className="size-3 text-primary" aria-hidden="true" />
                  {t("perQuintal")}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-7">
        <SectionHeading
          title={t("nearbyCentres")}
          action={
            <Link to="/centres" className="text-xs font-bold text-primary">
              {t("viewAll")}
            </Link>
          }
        />
        <div className="space-y-3">
          {CENTRES.slice(0, 2).map((c) => (
            <CentreCard key={c.id} centre={c} />
          ))}
        </div>
      </section>

      {activeBooking && (
        <p className="mt-6 rounded-2xl bg-accent p-4 text-xs leading-relaxed text-accent-foreground">
          {t("reachBy")} {activeBooking.slot.split("–")[0]?.trim()} ·{" "}
          {loc(cropById(activeBooking.cropId).name)} {activeBooking.quantity} q
        </p>
      )}
    </AppShell>
  );
}
