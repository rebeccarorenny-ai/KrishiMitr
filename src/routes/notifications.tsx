import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, BellRing, IndianRupee, Info, Users } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/lib/app-state";

export const Route = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications — KrishiMitra" },
      {
        name: "description",
        content:
          "Queue alerts, payment credits, weather warnings and support price updates for your procurement bookings.",
      },
      { property: "og:title", content: "Notifications — KrishiMitra" },
      {
        property: "og:description",
        content: "Turn-is-near alerts, payment credits and support price updates in one place.",
      },
    ],
  }),
  component: NotificationsPage,
});

const ICONS = { queue: Users, payment: IndianRupee, alert: AlertTriangle, info: Info } as const;

function NotificationsPage() {
  const { t, loc, notices, markAllRead, unreadCount } = useApp();

  return (
    <AppShell title={t("notifications")} showBack>
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-muted-foreground">
          {unreadCount > 0 ? `${unreadCount} ${t("unread")}` : t("allCaughtUp")}
        </p>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="text-xs font-bold text-primary">
            {t("done")}
          </button>
        )}
      </div>

      <ul className="mt-4 space-y-3">
        {notices.map((n) => {
          const Icon = ICONS[n.kind];
          return (
            <li
              key={n.id}
              className={`flex gap-3 rounded-2xl border p-4 ${
                n.read ? "border-border bg-card" : "border-primary/30 bg-primary/8"
              }`}
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-foreground">{loc(n.title)}</p>
                  {!n.read && <BellRing className="size-4 shrink-0 text-primary" aria-hidden="true" />}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{loc(n.body)}</p>
                <p className="mt-1.5 text-[11px] text-muted-foreground">{loc(n.time)}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </AppShell>
  );
}
