"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

export default function DriverInspections() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleNewInspection = () => {
    notify("Requesting new inspection", "info");
  };

  const handleViewPhotos = () => {
    notify("Opening inspection photos", "info");
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Inspections</h2>
        <Button onClick={handleNewInspection}>New inspection</Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Latest handover inspection</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 border-b border-hairline">
            <span className="text-caption text-body-muted">Mileage</span>
            <span className="text-body font-semibold text-ink">12,450 miles</span>
          </div>
          <div className="flex items-center justify-between p-3 border-b border-hairline">
            <span className="text-caption text-body-muted">Fuel level</span>
            <span className="text-body font-semibold text-ink">Full</span>
          </div>
          <div className="flex items-center justify-between p-3 border-b border-hairline">
            <span className="text-caption text-body-muted">Condition</span>
            <span className="text-body font-semibold text-ink">Good</span>
          </div>
          <div className="flex items-center justify-between p-3 border-b border-hairline">
            <span className="text-caption text-body-muted">Damage</span>
            <span className="text-body font-semibold text-ink">None</span>
          </div>
          <div className="flex items-center justify-between p-3 border-b border-hairline last:border-0">
            <span className="text-caption text-body-muted">Signed by</span>
            <span className="text-body font-semibold text-ink">Driver & Representative</span>
          </div>
        </div>
        <div className="mt-4">
          <Button className="w-full" onClick={handleViewPhotos}>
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
