import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/lib/app-state";
import { LANGUAGES } from "@/lib/i18n";

export const Route = createFileRoute("/language")({
  head: () => ({
    meta: [
      { title: "Language — KrishiMitra" },
      {
        name: "description",
        content: "Use KrishiMitra in Malayalam, Hindi or English.",
      },
      { property: "og:title", content: "Language — KrishiMitra" },
      {
        property: "og:description",
        content: "Switch KrishiMitra between Malayalam, Hindi and English at any time.",
      },
    ],
  }),
  component: LanguagePage,
});

function LanguagePage() {
  const { lang, setLang, confirmLang, t } = useApp();
  const navigate = useNavigate();

  return (
    <AppShell title={t("changeLanguage")} showBack>
      <ul className="space-y-3">
        {LANGUAGES.map((l) => {
          const selected = l.code === lang;
          return (
            <li key={l.code}>
              <button
                onClick={() => setLang(l.code)}
                aria-pressed={selected}
                className={`flex w-full items-center justify-between rounded-2xl border-2 px-5 py-4 text-left ${
                  selected ? "border-primary bg-primary/10" : "border-border bg-card"
                }`}
              >
                <span>
                  <span className="block text-lg font-bold text-foreground">{l.native}</span>
                  <span className="block text-xs text-muted-foreground">{l.label}</span>
                </span>
                {selected && (
                  <span className="grid size-7 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      <button
        onClick={() => {
          confirmLang();
          navigate({ to: "/" });
        }}
        className="mt-6 min-h-14 w-full rounded-2xl bg-primary text-base font-bold text-primary-foreground"
      >
        {t("continue")}
      </button>
    </AppShell>
  );
}
