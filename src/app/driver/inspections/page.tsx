"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button, EmptyState } from "@/components/ui";
import { MapPin, ShieldCheck, ChevronRight } from "lucide-react";

export default function DriverInspections() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
          <div ref={contentRef} className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-display-lg font-semibold tracking-tight text-ink">Inspections</h2>
          <Button>New inspection</Button>
        </div>

        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <h3 className="text-body font-semibold text-ink mb-4">Latest handover inspection</h3>
          <div className="space-y-4">
            <InspectionRow label="Mileage" value="12,450 miles" />
            <InspectionRow label="Fuel level" value="Full" />
            <InspectionRow label="Condition" value="Good" />
            <InspectionRow label="Damage" value="None" />
            <InspectionRow label="Signed by" value="Driver & Representative" />
          </div>
          <div className="mt-4">
            <Button className="w-full">
              View photos <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <h3 className="text-body font-semibold text-ink mb-4">Inspection history</h3>
          <div className="space-y-3">
            {[
              { date: "Mar 1, 2024", type: "Handover", status: "Finalised" },
              { date: "Feb 15, 2023", type: "Return", status: "Finalised" },
            ].map((i) => (
              <div key={i.date} className="flex items-center justify-between p-3 rounded-lg border border-hairline">
                <span className="text-body text-ink">{i.type} inspection</span>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-body-muted">{i.date}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber/15 text-ink">
                    {i.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
  );
}

function InspectionRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between p-3 border-b border-hairline last:border-0">
      <span className="text-caption text-body-muted">{label}</span>
      <span className="text-body font-semibold text-ink">{value}</span>
    </div>
  );
}

