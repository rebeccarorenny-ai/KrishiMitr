import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/lib/app-state";

export const Route = createFileRoute("/help")({
  head: () => ({
    meta: [
      { title: "Help & support — KrishiMitra" },
      {
        name: "description",
        content:
          "How slot booking works, what to carry to the purchase centre, and the toll-free procurement helpline.",
      },
      { property: "og:title", content: "Help & support — KrishiMitra" },
      {
        property: "og:description",
        content: "Step-by-step guide to procurement slot booking plus the toll-free helpline.",
      },
    ],
  }),
  component: HelpPage,
});

function HelpPage() {
  const { t } = useApp();
  const steps = [t("step1"), t("step2"), t("step3"), t("step4")];

  return (
    <AppShell title={t("help")} showBack>
      <section className="rounded-3xl border border-border bg-card p-5">
        <h2 className="text-sm font-bold text-foreground">{t("guides")}</h2>
        <ol className="mt-4 space-y-4">
          {steps.map((s, i) => (
            <li key={s} className="flex gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/12 text-xs font-bold text-primary">
                {i + 1}
              </span>
              <p className="pt-1.5 text-sm leading-snug text-foreground">{s}</p>
            </li>
          ))}
        </ol>
      </section>

      <a
        href="tel:18004251550"
        className="mt-5 flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-primary text-base font-bold text-primary-foreground"
      >
        <Phone className="size-5" aria-hidden="true" />
        {t("callSupport")} · 1800 425 1550
      </a>

      <p className="mt-4 rounded-2xl bg-accent p-4 text-xs leading-relaxed text-accent-foreground">
        Check with your local procurement centre about the documents required
        for registration and slot booking. Only share personal and banking
        information through verified official channels.
      </p>
    </AppShell>
  );
}
