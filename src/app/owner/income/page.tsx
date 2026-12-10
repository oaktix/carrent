"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

export default function OwnerIncome() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleViewPayout = (date: string) => {
    router.push(`/owner/income/${date}`);
    notify(`Viewing payout for ${date}`, "info");
  };

  const handleConfigureFee = () => {
    router.push("/admin/fee-settings");
    notify("Opening fee configuration", "info");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-2xl">
      <h2 className="text-display-lg font-semibold tracking-tight text-ink">Income & payouts</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Gross income", value: "£2,400" },
          { label: "Platform fee", value: "-£240" },
          { label: "Net payout", value: "£2,160" },
          { label: "Pending", value: "£600" },
        ].map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Payout history</h3>
        <div className="space-y-3">
          {[
            { date: "Mar 10, 2024", amount: "£720", status: "paid" },
            { date: "Mar 3, 2024", amount: "£720", status: "paid" },
            { date: "Feb 25, 2024", amount: "£720", status: "pending" },
          ].map((p) => (
            <div key={p.date} className="flex items-center justify-between p-3 rounded-lg border border-hairline cursor-pointer" onClick={() => handleViewPayout(p.date)}>
              <span className="text-body text-ink">{p.date}</span>
              <div className="text-right">
                <span className={`text-body font-semibold ${p.status === "paid" ? "text-amber" : "text-ink"}`}>
                  {p.amount}
                </span>
                <span className={`text-[11px] ${p.status === "paid" ? "text-amber" : "text-ink"}`}>
                  {p.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Management fee</h3>
        <p className="text-caption text-body-muted mb-4">Standard managed-fleet fee: 10% of gross rental income.</p>
        <div className="flex items-center gap-2">
          <span className="text-body font-semibold text-ink">10%</span>
          <span className="text-caption text-body-muted">configurable by administrator</span>
        </div>
        <Button variant="ghost" className="mt-4 w-full" onClick={handleConfigureFee}>
          Configure fees <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-hairline bg-surface-pearl p-4">
      <div className="text-caption font-semibold text-body-muted uppercase tracking-wider">{label}</div>
      <div className="text-body font-semibold text-ink mt-1">{value}</div>
    </div>
  );
}

