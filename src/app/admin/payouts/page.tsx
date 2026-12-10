"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const PAYOUTS = [
  { id: "pt1", owner: "Alex Fleet", amount: "£2,160", status: "paid", paidAt: "Mar 10, 2024" },
  { id: "pt2", owner: "Alex Fleet", amount: "£2,160", status: "paid", paidAt: "Mar 3, 2024" },
  { id: "pt3", owner: "Sarah Lee", amount: "£2,520", status: "pending", paidAt: "Mar 17, 2024" },
  { id: "pt4", owner: "Sarah Lee", amount: "£2,100", status: "paid", paidAt: "Mar 3, 2024" },
];

const STATUS_BADGE: Record<string, string> = {
  paid: "bg-emerald-500/15 text-emerald-800",
  pending: "bg-surface-pearl border border-hairline text-ink",
  failed: "bg-crimson/10 text-crimson",
};

export default function AdminPayouts() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleManage = () => {
    notify("Opening payout management", "info");
  };

  const handleView = (id: string) => {
    router.push(`/admin/payouts/${id}`);
    notify(`Viewing payout ${id}`, "info");
  };

  const handlePay = (id: string) => {
    notify(`Payout ${id} sent to Stripe`, "success");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Payouts</h2>
        <Button onClick={handleManage}>Manage payouts <ChevronRight className="w-4 h-4 ml-2" /></Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-body font-semibold text-ink">Owner payouts</h3>
          <span className="text-caption text-body-muted">{PAYOUTS.length} payouts</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Owner</th>
                <th className="pb-3 font-semibold text-ink">Amount</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Paid At</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bone/30">
              {PAYOUTS.map((p) => (
                <tr key={p.id} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{p.owner}</td>
                  <td className="py-4 text-body text-ink">{p.amount}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${STATUS_BADGE[p.status]}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="py-4 text-body text-ink">{p.paidAt}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleView(p.id)}>
                        View <ChevronRight className="w-3 h-3 ml-1" />
                      </Button>
                      {p.status === "pending" ? (
                        <Button variant="ghost" size="sm" onClick={() => handlePay(p.id)}>
                          Pay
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
