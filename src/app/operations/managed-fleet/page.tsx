"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const FLEET = [
  { id: "mf1", vehicle: "2022 Toyota Prius Hybrid", operator: "Jane Smith", mode: "Managed Fleet", status: "Active", location: "Glasgow" },
  { id: "mf2", vehicle: "2023 Tesla Model 3", operator: "Sarah Lee", mode: "Managed Fleet", status: "Active", location: "Aberdeen" },
  { id: "mf3", vehicle: "2021 Ford Focus", operator: "Mike Ross", mode: "Managed Fleet", status: "Maintenance", location: "Edinburgh" },
  { id: "mf4", vehicle: "2021 VW Transporter", operator: "David Clark", mode: "Managed Fleet", status: "Paused", location: "Dundee" },
];

const STATUS_BADGE: Record<string, string> = {
  Active: "bg-emerald-500/15 text-emerald-800",
  Maintenance: "bg-amber/15 text-ink",
  Paused: "bg-surface-pearl border border-hairline text-ink",
  OffRoad: "bg-crimson/10 text-crimson",
};

export default function OperationsManagedFleet() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleViewFleet = () => {
    notify("Opening managed fleet board", "info");
  };

  const handleView = (id: string) => {
    router.push(`/operations/managed-fleet/${id}`);
    notify(`Viewing vehicle ${id}`, "info");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Managed fleet</h2>
        <Button onClick={handleViewFleet}>View managed fleet <ChevronRight className="w-4 h-4 ml-2" /></Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-body font-semibold text-ink">Managed vehicles</h3>
          <span className="text-caption text-body-muted">{FLEET.length} vehicles</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Vehicle</th>
                <th className="pb-3 font-semibold text-ink">Operator</th>
                <th className="pb-3 font-semibold text-ink">Mode</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Location</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bone/30">
              {FLEET.map((f) => (
                <tr key={f.id} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{f.vehicle}</td>
                  <td className="py-4 text-body text-ink">{f.operator}</td>
                  <td className="py-4 text-body text-ink">{f.mode}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${STATUS_BADGE[f.status]}`}>
                      {f.status}
                    </span>
                  </td>
                  <td className="py-4 text-body text-ink">{f.location}</td>
                  <td className="py-4">
                    <Button variant="ghost" size="sm" onClick={() => handleView(f.id)}>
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
