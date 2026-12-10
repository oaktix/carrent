"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const PAYMENTS = [
  { id: "p1", rental: "Toyota Prius Hybrid — Jane Smith", purpose: "rental", amount: "£280", status: "succeeded", date: "Mar 10, 2024" },
  { id: "p2", rental: "Toyota Prius Hybrid — Jane Smith", purpose: "deposit", amount: "£500", status: "succeeded", date: "Mar 1, 2024" },
  { id: "p3", rental: "Ford Focus — Mike Ross", purpose: "rental", amount: "£220", status: "pending", date: "Mar 12, 2024" },
  { id: "p4", rental: "Tesla Model 3 — Sarah Lee", purpose: "rental", amount: "£350", status: "succeeded", date: "Mar 9, 2024" },
  { id: "p5", rental: "BMW 3 Series — David Clark", purpose: "deduction", amount: "-£150", status: "processing", date: "Mar 8, 2024" },
];

const STATUS_BADGE: Record<string, string> = {
  succeeded: "bg-emerald-500/15 text-emerald-800",
  pending: "bg-surface-pearl border border-hairline text-ink",
  processing: "bg-amber/15 text-ink",
  failed: "bg-crimson/10 text-crimson",
};

export default function AdminPayments() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleViewAll = () => {
    notify("Opening all payments", "info");
  };

  const handleView = (id: string) => {
    router.push(`/admin/payments/${id}`);
    notify(`Viewing payment ${id}`, "info");
  };

  const handleRetry = (id: string) => {
    notify(`Retrying payment ${id}`, "success");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Payments</h2>
        <Button onClick={handleViewAll}>View all payments <ChevronRight className="w-4 h-4 ml-2" /></Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-body font-semibold text-ink">Stripe payments</h3>
          <span className="text-caption text-body-muted">{PAYMENTS.length} payments</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Rental</th>
                <th className="pb-3 font-semibold text-ink">Purpose</th>
                <th className="pb-3 font-semibold text-ink">Amount</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Date</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bone/30">
              {PAYMENTS.map((p) => (
                <tr key={p.id} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{p.rental}</td>
                  <td className="py-4 text-body text-ink">{p.purpose}</td>
                  <td className="py-4 text-body text-ink">{p.amount}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${STATUS_BADGE[p.status]}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="py-4 text-body text-ink">{p.date}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleView(p.id)}>
                        View <ChevronRight className="w-3 h-3 ml-1" />
                      </Button>
                      {p.status === "failed" || p.status === "processing" ? (
                        <Button variant="ghost" size="sm" onClick={() => handleRetry(p.id)}>
                          Retry
                        </Button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
