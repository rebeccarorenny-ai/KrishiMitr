import { Check, Sprout } from "lucide-react";
import { useApp } from "@/lib/app-state";
import { LANGUAGES } from "@/lib/i18n";

export function LanguageGate() {
  const { lang, setLang, confirmLang, t } = useApp();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-6 pb-8 pt-14">
        <span className="grid size-14 place-items-center rounded-3xl bg-primary text-primary-foreground">
          <Sprout className="size-7" aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-foreground">
          {t("appName")}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{t("tagline")}</p>

        <h2 className="mt-10 text-lg font-bold text-foreground">{t("chooseLanguage")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t("chooseLanguageSub")}</p>

        <ul className="mt-5 space-y-3">
          {LANGUAGES.map((l) => {
            const selected = l.code === lang;
            return (
              <li key={l.code}>
                <button
                  onClick={() => setLang(l.code)}
                  aria-pressed={selected}
                  className={`flex w-full items-center justify-between rounded-2xl border-2 px-5 py-4 text-left transition-colors ${
                    selected
                      ? "border-primary bg-primary/10"
                      : "border-border bg-card hover:bg-secondary"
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
          onClick={confirmLang}
          className="mt-auto min-h-14 w-full rounded-2xl bg-primary text-base font-bold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {t("continue")}
        </button>
      </div>
    </div>
  );
}
