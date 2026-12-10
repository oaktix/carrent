"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const DISPUTES = [
  { id: "ds1", rental: "Toyota Prius Hybrid — Jane Smith", type: "Deposit deduction", amount: "£150", status: "open", reported: "Mar 8, 2024" },
  { id: "ds2", rental: "Ford Focus — Mike Ross", type: "Damage claim", amount: "£400", status: "under-review", reported: "Mar 10, 2024" },
  { id: "ds3", rental: "Tesla Model 3 — Sarah Lee", type: "Late return fee", amount: "£80", status: "resolved", reported: "Mar 5, 2024" },
];

const STATUS_BADGE: Record<string, string> = {
  open: "bg-amber/15 text-ink",
  "under-review": "bg-surface-pearl border border-hairline text-ink",
  resolved: "bg-emerald-500/15 text-emerald-800",
  closed: "bg-surface-pearl border border-hairline text-ink",
};

export default function AdminDisputes() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleManage = () => {
    notify("Opening dispute center", "info");
  };

  const handleView = (id: string) => {
    router.push(`/admin/disputes/${id}`);
    notify(`Viewing dispute ${id}`, "info");
  };

  const handleResolve = (id: string) => {
    notify(`Dispute ${id} resolved`, "success");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Disputes</h2>
        <Button onClick={handleManage}>Manage disputes <ChevronRight className="w-4 h-4 ml-2" /></Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-body font-semibold text-ink">Deposit deductions & disputes</h3>
          <span className="text-caption text-body-muted">{DISPUTES.length} disputes</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Rental</th>
                <th className="pb-3 font-semibold text-ink">Type</th>
                <th className="pb-3 font-semibold text-ink">Amount</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Reported</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bone/30">
              {DISPUTES.map((d) => (
                <tr key={d.id} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{d.rental}</td>
                  <td className="py-4 text-body text-ink">{d.type}</td>
                  <td className="py-4 text-body text-ink">{d.amount}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${STATUS_BADGE[d.status]}`}>
                      {d.status.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                    </span>
                  </td>
                  <td className="py-4 text-body text-ink">{d.reported}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleView(d.id)}>
                        View <ChevronRight className="w-3 h-3 ml-1" />
                      </Button>
                      {d.status !== "resolved" && d.status !== "closed" ? (
                        <Button variant="ghost" size="sm" onClick={() => handleResolve(d.id)}>
                          Resolve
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
