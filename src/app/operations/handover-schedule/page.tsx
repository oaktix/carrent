"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const HANDOVERS = [
  { id: "h1", vehicle: "2022 Toyota Prius Hybrid", driver: "Jane Smith", time: "Today • 2:00 PM", location: "Glasgow Depot", status: "scheduled" },
  { id: "h2", vehicle: "2023 Tesla Model 3", driver: "Sarah Lee", time: "Tomorrow • 10:00 AM", location: "Aberdeen Hub", status: "scheduled" },
  { id: "h3", vehicle: "2021 Volkswagen Transporter", driver: "Mike Ross", time: "Mar 16 • 11:30 AM", location: "Dundee", status: "confirmed" },
  { id: "h4", vehicle: "2022 BMW 3 Series", driver: "David Clark", time: "Mar 18 • 4:00 PM", location: "Glasgow Depot", status: "pending" },
];

const STATUS_BADGE: Record<string, string> = {
  scheduled: "bg-amber/15 text-ink",
  confirmed: "bg-emerald-500/15 text-emerald-800",
  pending: "bg-surface-pearl border border-hairline text-ink",
  completed: "bg-surface-pearl border border-hairline text-ink",
};

export default function OperationsHandoverSchedule() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Handover schedule</h2>
        <Button>View schedule <ChevronRight className="w-4 h-4 ml-2" /></Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-body font-semibold text-ink">Upcoming handovers</h3>
          <span className="text-caption text-body-muted">{HANDOVERS.length} scheduled</span>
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
              {HANDOVERS.map((h) => (
                <tr key={h.id} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{h.vehicle}</td>
                  <td className="py-4 text-body text-ink">{h.driver}</td>
                  <td className="py-4 text-body text-ink">{h.time}</td>
                  <td className="py-4 text-body text-ink">{h.location}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${STATUS_BADGE[h.status]}`}>
                      {h.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <LinkButton href="/operations/inspections" size="sm">
                      Start Inspection
                    </LinkButton>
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

function LinkButton({ href, size = "sm", children }: { href: string; size?: "sm" | "md"; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-pill border border-hairline bg-bone text-caption font-semibold text-ink hover:border-amber hover:text-amber transition-colors",
        size === "sm" && "text-xs",
        size === "md" && "text-button-utility"
      )}
    >
      {children} <ChevronRight className="w-3 h-3" />
    </a>
  );
}
