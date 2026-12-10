"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const DEPOSITS = [
  { id: "d1", rental: "Toyota Prius Hybrid — Jane Smith", amount: "£500", status: "held", heldUntil: "Mar 29, 2024" },
  { id: "d2", rental: "Ford Focus — Mike Ross", amount: "£300", status: "released", heldUntil: "Mar 15, 2024" },
  { id: "d3", rental: "Tesla Model 3 — Sarah Lee", amount: "£500", status: "partially_deducted", heldUntil: "Mar 22, 2024" },
  { id: "d4", rental: "BMW 3 Series — David Clark", amount: "£400", status: "held", heldUntil: "Apr 10, 2024" },
];

const STATUS_BADGE: Record<string, string> = {
  held: "bg-amber/15 text-ink",
  released: "bg-emerald-500/15 text-emerald-800",
  partially_deducted: "bg-amber/15 text-ink",
  fully_deducted: "bg-crimson/10 text-crimson",
};

export default function AdminDeposits() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleManage = () => {
    notify("Opening deposit management", "info");
  };

  const handleView = (id: string) => {
    router.push(`/admin/deposits/${id}`);
    notify(`Viewing deposit ${id}`, "info");
  };

  const handleRelease = (id: string) => {
    notify(`Deposit ${id} released`, "success");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Deposits</h2>
        <Button onClick={handleManage}>Manage deposits <ChevronRight className="w-4 h-4 ml-2" /></Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-body font-semibold text-ink">Security deposits</h3>
          <span className="text-caption text-body-muted">{DEPOSITS.length} deposits</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Rental</th>
                <th className="pb-3 font-semibold text-ink">Amount</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Held Until</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bone/30">
              {DEPOSITS.map((d) => (
                <tr key={d.id} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{d.rental}</td>
                  <td className="py-4 text-body text-ink">{d.amount}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${STATUS_BADGE[d.status]}`}>
                      {d.status.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                    </span>
                  </td>
                  <td className="py-4 text-body text-ink">{d.heldUntil}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleView(d.id)}>
                        View <ChevronRight className="w-3 h-3 ml-1" />
                      </Button>
                      {d.status === "held" ? (
                        <Button variant="ghost" size="sm" onClick={() => handleRelease(d.id)}>
                          Release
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
