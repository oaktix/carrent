"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const RETURNS = [
  { id: "rt1", vehicle: "2023 Tesla Model 3", driver: "Sarah Lee", time: "Today • 3:00 PM", location: "Aberdeen Hub", status: "scheduled" },
  { id: "rt2", vehicle: "2022 Toyota Prius Hybrid", driver: "Jane Smith", time: "Mar 20 • 9:00 AM", location: "Glasgow Depot", status: "pending" },
  { id: "rt3", vehicle: "2021 Ford Focus", driver: "Mike Ross", time: "Mar 19 • 2:00 PM", location: "Edinburgh", status: "completed" },
];

const STATUS_BADGE: Record<string, string> = {
  scheduled: "bg-amber/15 text-ink",
  pending: "bg-surface-pearl border border-hairline text-ink",
  completed: "bg-emerald-500/15 text-emerald-800",
  overdue: "bg-crimson/10 text-crimson",
};

export default function OperationsReturnSchedule() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleViewReturns = () => {
    notify("Viewing return calendar", "info");
  };

  const handleStartInspection = (vehicle: string) => {
    notify(`Starting return inspection for ${vehicle}`, "success");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Return schedule</h2>
        <Button onClick={handleViewReturns}>View returns <ChevronRight className="w-4 h-4 ml-2" /></Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-body font-semibold text-ink">Upcoming vehicle returns</h3>
          <span className="text-caption text-body-muted">{RETURNS.length} scheduled</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Vehicle</th>
                <th className="pb-3 font-semibold text-ink">Driver</th>
                <th className="pb-3 font-semibold text-ink">Time</th>
                <th className="pb-3 font-semibold text-ink">Location</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bone/30">
              {RETURNS.map((r) => (
                <tr key={r.id} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{r.vehicle}</td>
                  <td className="py-4 text-body text-ink">{r.driver}</td>
                  <td className="py-4 text-body text-ink">{r.time}</td>
                  <td className="py-4 text-body text-ink">{r.location}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${STATUS_BADGE[r.status]}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <Button variant="ghost" size="sm" onClick={() => handleStartInspection(r.vehicle)}>
                      Start Inspection <ChevronRight className="w-3 h-3 ml-1" />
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
