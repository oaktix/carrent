"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";

export default function OwnerInspections() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleView = (vehicle: string) => {
    router.push(`/owner/inspections/${vehicle.toLowerCase().replace(/\s+/g, "-")}`);
    notify(`Viewing inspection for ${vehicle}`, "info");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-2xl">
      <h2 className="text-display-lg font-semibold tracking-tight text-ink">Inspections</h2>
      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Recent inspections</h3>
        <div className="space-y-4">
          {[
            { vehicle: "Toyota Prius Hybrid", type: "Handover", date: "Mar 1, 2024", status: "finalised" },
            { vehicle: "Ford Focus", type: "Return", date: "Feb 20, 2024", status: "finalised" },
          ].map((i) => (
            <div key={i.vehicle} className="flex items-center justify-between p-3 rounded-lg border border-hairline cursor-pointer" onClick={() => handleView(i.vehicle)}>
              <div>
                <span className="text-body text-ink">{i.vehicle}</span>
                <p className="text-caption text-body-muted">{i.type} inspection &bull; {i.date}</p>
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-semibold bg-amber/15 text-ink`}>
                {i.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

