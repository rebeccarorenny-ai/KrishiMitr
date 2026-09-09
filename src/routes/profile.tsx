import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Banknote,
  Bell,
  ChevronRight,
  HelpCircle,
  Landmark,
  Languages,
  MapPin,
  Phone,
  Ruler,
  User,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/lib/app-state";
import { FARMER } from "@/lib/data";
import { LANGUAGES } from "@/lib/i18n";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "My farmer profile — KrishiMitra" },
      {
        name: "description",
        content:
          "Farmer ID, village, land holding and bank account used for government procurement payments.",
      },
      { property: "og:title", content: "My farmer profile — KrishiMitra" },
      {
        property: "og:description",
        content: "Your registration details, language preference and payment account.",
      },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { t, loc, lang, bookings } = useApp();
  const completed = bookings.filter((b) => b.status === "completed");
  const earned = completed.reduce((s, b) => s + (b.amount ?? 0), 0);
  const native = LANGUAGES.find((l) => l.code === lang)!.native;

  return (
    <AppShell title={t("profile")}>
      <section className="flex items-center gap-4 rounded-3xl border border-border bg-card p-5">
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-primary/12 text-primary">
          <User className="size-8" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-lg font-extrabold text-foreground">{loc(FARMER.name)}</p>
          <p className="text-xs text-muted-foreground">
            {t("farmerId")}: {FARMER.id}
          </p>
          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <Phone className="size-3.5" aria-hidden="true" />
            {FARMER.phone}
          </p>
        </div>
      </section>

      <section className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-primary/10 p-4">
          <p className="text-[11px] font-semibold uppercase text-primary">{t("completed")}</p>
          <p className="mt-1 text-2xl font-black text-foreground">{completed.length}</p>
        </div>
        <div className="rounded-2xl bg-accent p-4">
          <p className="text-[11px] font-semibold uppercase text-accent-foreground">{t("paid")}</p>
          <p className="mt-1 text-2xl font-black text-foreground">
            ₹{earned.toLocaleString("en-IN")}
          </p>
        </div>
      </section>

      <section className="mt-5 rounded-3xl border border-border bg-card">
        <h2 className="border-b border-border px-5 py-3 text-sm font-bold text-foreground">
          {t("myDetails")}
        </h2>
        <dl className="divide-y divide-border">
          {[
            { Icon: MapPin, label: t("village"), value: loc(FARMER.village) },
            { Icon: Ruler, label: t("landHolding"), value: `${FARMER.acres} ${t("acres")}` },
            { Icon: Landmark, label: t("bankAccount"), value: FARMER.bank },
            { Icon: Banknote, label: t("paymentStatus"), value: t("paid") },
          ].map(({ Icon, label, value }) => (
            <div key={label} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-5 py-3.5">
              <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <dt className="truncate text-sm text-muted-foreground">{label}</dt>
              <dd className="truncate text-sm font-bold text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ul className="mt-5 space-y-3">
        {[
          { to: "/language", Icon: Languages, label: t("changeLanguage"), hint: native },
          { to: "/notifications", Icon: Bell, label: t("notifications"), hint: "" },
          { to: "/help", Icon: HelpCircle, label: t("help"), hint: "" },
        ].map(({ to, Icon, label, hint }) => (
          <li key={label}>
            <Link
              to={to}
              className="grid min-h-14 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card px-5"
            >
              <Icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="truncate text-sm font-bold text-foreground">{label}</span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                {hint}
                <ChevronRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
