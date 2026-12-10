"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const RENTALS = [
  { id: "op1", driver: "Jane Smith", vehicle: "2022 Toyota Prius Hybrid", status: "active", rate: "£280/wk", payment: "Paid", location: "Glasgow" },
  { id: "op2", driver: "Mike Ross", vehicle: "2021 Ford Focus", status: "scheduled", rate: "£220/wk", payment: "Pending", location: "Edinburgh" },
  { id: "op3", driver: "Sarah Lee", vehicle: "2023 Tesla Model 3", status: "active", rate: "£350/wk", payment: "Paid", location: "Aberdeen" },
  { id: "op4", driver: "David Clark", vehicle: "2022 BMW 3 Series", status: "pending_agreement", rate: "£320/wk", payment: "—", location: "Glasgow" },
];

const STATUS_BADGE: Record<string, string> = {
  active: "bg-amber/15 text-ink",
  scheduled: "bg-surface-pearl border border-hairline text-ink",
  "pending_agreement": "bg-amber/15 text-ink",
  completed: "bg-emerald-500/15 text-emerald-800",
};

export default function OperationsRentals() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleManage = () => {
    notify("Opening rental management", "info");
  };

  const handleView = (id: string) => {
    router.push(`/operations/rentals/${id}`);
    notify(`Viewing rental ${id}`, "info");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Rentals</h2>
        <Button onClick={handleManage}>Manage rentals <ChevronRight className="w-4 h-4 ml-2" /></Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-body font-semibold text-ink">Managed-fleet rentals</h3>
          <span className="text-caption text-body-muted">{RENTALS.length} rentals</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Driver</th>
                <th className="pb-3 font-semibold text-ink">Vehicle</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Rate</th>
                <th className="pb-3 font-semibold text-ink">Payment</th>
                <th className="pb-3 font-semibold text-ink">Location</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bone/30">
              {RENTALS.map((r) => (
                <tr key={r.id} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{r.driver}</td>
                  <td className="py-4 text-body text-ink">{r.vehicle}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${STATUS_BADGE[r.status]}`}>
                      {r.status.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                    </span>
                  </td>
                  <td className="py-4 text-body text-ink">{r.rate}</td>
                  <td className="py-4 text-body text-ink">{r.payment}</td>
                  <td className="py-4 text-body text-ink">{r.location}</td>
                  <td className="py-4">
                    <Button variant="ghost" size="sm" onClick={() => handleView(r.id)}>
                      View <ChevronRight className="w-3 h-3 ml-1" />
                    </Button>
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
