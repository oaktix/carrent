"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { Calendar, ChevronRight } from "lucide-react";

export default function OwnerAvailability() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
          <div ref={contentRef} className="space-y-8 max-w-2xl">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Availability</h2>

        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <h3 className="text-body font-semibold text-ink mb-4">Vehicle availability</h3>
          <div className="space-y-4">
            {[
              { vehicle: "Toyota Prius Hybrid", status: "available" },
              { vehicle: "Ford Focus", status: "booked" },
              { vehicle: "Tesla Model 3", status: "maintenance" },
            ].map((v) => (
              <div key={v.vehicle} className="flex items-center justify-between p-3 rounded-lg border border-hairline">
                <span className="text-body text-ink">{v.vehicle}</span>
                <span className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                  v.status === "available" ? "bg-amber/15 text-ink" :
                  v.status === "booked" ? "bg-crimson/10 text-crimson" :
                  "bg-crimson/10 text-crimson"
                }`}>
                  {v.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <h3 className="text-body font-semibold text-ink mb-4">Block dates</h3>
          <p className="text-caption text-body-muted mb-4">Mark your vehicle as unavailable for specific dates.</p>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <input type="date" className="h-10 rounded-lg border border-hairline bg-bone text-ink px-3 focus:outline-none focus:ring-2 focus:ring-amber" />
              <input type="date" className="h-10 rounded-lg border border-hairline bg-bone text-ink px-3 focus:outline-none focus:ring-2 focus:ring-amber" />
              <Button size="sm">Block</Button>
            </div>
          </div>
        </div>
      </div>
  );
}

