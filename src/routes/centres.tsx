import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { CentreCard } from "@/components/ui-bits";
import { useApp } from "@/lib/app-state";
import { CENTRES, CROPS } from "@/lib/data";

export const Route = createFileRoute("/centres")({
  head: () => ({
    meta: [
      { title: "Nearby purchase centres — KrishiMitra" },
      {
        name: "description",
        content:
          "Find government procurement centres near you with live queue length, daily capacity and crops accepted.",
      },
      { property: "og:title", content: "Nearby purchase centres — KrishiMitra" },
      {
        property: "og:description",
        content: "Live queue length and capacity for government procurement centres near you.",
      },
    ],
  }),
  component: CentresPage,
});

function CentresPage() {
  const { t, loc } = useApp();
  const [crop, setCrop] = useState<string>("all");
  const list = crop === "all" ? CENTRES : CENTRES.filter((c) => c.crops.includes(crop));

  return (
    <AppShell title={t("centres")} showBack>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2">
        {[{ id: "all", label: t("viewAll") }, ...CROPS.map((c) => ({ id: c.id, label: loc(c.name) }))].map(
          (opt) => (
            <button
              key={opt.id}
              onClick={() => setCrop(opt.id)}
              aria-pressed={crop === opt.id}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                crop === opt.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              {opt.label}
            </button>
          ),
        )}
      </div>
      <div className="mt-3 space-y-3">
        {list.map((c) => (
          <CentreCard key={c.id} centre={c} />
        ))}
      </div>
    </AppShell>
  );
}
