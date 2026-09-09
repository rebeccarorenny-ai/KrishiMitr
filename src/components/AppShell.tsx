import { Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, Bell, Languages, Sprout } from "lucide-react";
import type { ReactNode } from "react";
import { useApp } from "@/lib/app-state";
import { BottomNav } from "./BottomNav";
import { LanguageGate } from "./LanguageGate";

type Props = {
  children: ReactNode;
  title?: string;
  showBack?: boolean;
  hideNav?: boolean;
};

export function AppShell({ children, title, showBack, hideNav }: Props) {
  const { t, langChosen, unreadCount } = useApp();
  const router = useRouter();

  if (!langChosen) return <LanguageGate />;

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-md pb-24">
        <header className="sticky top-0 z-30 border-b border-border/70 bg-card/95 backdrop-blur">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
            <div className="flex min-w-0 items-center gap-2">
              {showBack ? (
                <button
                  onClick={() => router.history.back()}
                  aria-label={t("back")}
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground"
                >
                  <ArrowLeft className="size-5" aria-hidden="true" />
                </button>
              ) : (
                <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
                  <Sprout className="size-5" aria-hidden="true" />
                </span>
              )}
              <div className="min-w-0">
                <p className="truncate text-base font-bold tracking-tight text-foreground">
                  {title ?? t("appName")}
                </p>
                {!title && (
                  <p className="truncate text-[11px] text-muted-foreground">{t("tagline")}</p>
                )}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Link
                to="/language"
                aria-label={t("changeLanguage")}
                className="grid size-10 place-items-center rounded-full bg-secondary text-secondary-foreground"
              >
                <Languages className="size-5" aria-hidden="true" />
              </Link>
              <Link
                to="/notifications"
                aria-label={t("notifications")}
                className="relative grid size-10 place-items-center rounded-full bg-secondary text-secondary-foreground"
              >
                <Bell className="size-5" aria-hidden="true" />
                {unreadCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                    {unreadCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </header>
        <main className="px-4 py-4">{children}</main>
      </div>
      {!hideNav && <BottomNav />}
    </div>
  );
}
