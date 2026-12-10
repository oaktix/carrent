"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { CreditCard, ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const PAYMENTS = [
  { date: "Mar 10, 2024", description: "Weekly rental", amount: "-£280", status: "succeeded" },
  { date: "Mar 3, 2024", description: "Weekly rental", amount: "-£280", status: "succeeded" },
  { date: "Feb 25, 2024", description: "Security deposit", amount: "-£500", status: "succeeded" },
  { date: "Feb 20, 2024", description: "First rental payment", amount: "-£280", status: "succeeded" },
];

export default function DriverPayments() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleAddCard = () => {
    router.push("/driver/payments/card");
    notify("Adding payment card", "info");
  };

  const handleMakePayment = () => {
    notify("Processing weekly payment of £280", "success");
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Payments</h2>
        <Button onClick={handleAddCard}>Add card <ChevronRight className="w-4 h-4 ml-2" /></Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-body font-semibold text-ink">Next payment</h3>
            <p className="text-caption text-body-muted">Due Mar 17, 2024</p>
          </div>
          <span className="text-hero-display font-semibold text-amber">£280</span>
        </div>
        <Button className="w-full" onClick={handleMakePayment}>
          Make payment now <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Payment history</h3>
        <div className="space-y-3">
          {PAYMENTS.map((p) => (
            <div key={p.date} className="flex items-center justify-between p-3 rounded-lg border border-hairline">
              <div className="flex items-center gap-3">
                <CreditCard className="w-4 h-4 text-body-muted" />
                <div>
                  <span className="text-body text-ink">{p.description}</span>
                  <span className="text-[11px] text-body-muted block">{p.date}</span>
                </div>
              </div>
              <div className="text-right">
                <span className={`text-body font-semibold ${
                  p.amount.startsWith("-") ? "text-ink" : "text-amber"
                }`}>
                  {p.amount}
                </span>
                <span className={`text-[11px] font-semibold ${p.status === "succeeded" ? "text-amber" : "text-ink"}`}>
                  {p.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
