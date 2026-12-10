"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { Briefcase, Clock, ChevronRight } from "lucide-react";

export default function OwnerMaintenance() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
          <div ref={contentRef} className="space-y-8 max-w-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-display-lg font-semibold tracking-tight text-ink">Maintenance</h2>
          <Button>Report issue</Button>
        </div>

        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <h3 className="text-body font-semibold text-ink mb-4">Open jobs</h3>
          <div className="space-y-4">
            {[
              { title: "Brake inspection", vehicle: "Toyota Prius Hybrid", status: "Scheduled", date: "Mar 12" },
              { title: "Oil change", vehicle: "Ford Focus", status: "In Progress", date: "Mar 10" },
            ].map((j) => (
              <div key={j.title} className="p-4 rounded-xl border border-hairline">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-body font-semibold text-ink">{j.title}</h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber/15 text-ink">
                    {j.status}
                  </span>
                </div>
                <p className="text-caption text-body-muted mb-2">{j.vehicle}</p>
                <div className="flex items-center gap-2">
                  <Clock className="w-3 h-3 text-body-muted" />
                  <span className="text-caption text-body-muted">{j.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
  );
}

