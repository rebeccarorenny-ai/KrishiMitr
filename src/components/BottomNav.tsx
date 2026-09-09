import { Link } from "@tanstack/react-router";
import { Home, CalendarCheck, Radio, User } from "lucide-react";
import { useApp } from "@/lib/app-state";

const items = [
  { to: "/", key: "home", Icon: Home, exact: true },
  { to: "/bookings", key: "bookings", Icon: CalendarCheck, exact: false },
  { to: "/track", key: "track", Icon: Radio, exact: false },
  { to: "/profile", key: "profile", Icon: User, exact: false },
] as const;

export function BottomNav() {
  const { t } = useApp();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 backdrop-blur">
      <ul className="mx-auto flex max-w-md">
        {items.map(({ to, key, Icon, exact }) => (
          <li key={key} className="flex-1">
            <Link
              to={to}
              activeOptions={{ exact }}
              className="group flex min-h-16 flex-col items-center justify-center gap-1 text-muted-foreground data-[status=active]:text-primary"
            >
              <span className="rounded-full px-4 py-1 transition-colors group-data-[status=active]:bg-primary/10">
                <Icon className="size-5" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <span className="text-[11px] font-semibold">{t(key)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
