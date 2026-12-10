"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";

const INSPECTIONS = [
  { vehicle: "Toyota Prius Hybrid", type: "Handover", date: "Dec 1, 2026", mileage: "12,400 miles", fuel: "100%", notes: "Clean exterior and interior. All PHV badges present.", status: "finalised" },
  { vehicle: "Ford Focus", type: "Return", date: "Nov 20, 2026", mileage: "24,100 miles", fuel: "75%", notes: "Minor scuff on rear bumper noted; no deposit deduction.", status: "finalised" },
];

export default function OwnerInspections() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<(typeof INSPECTIONS)[number] | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
    <div ref={contentRef} className="space-y-8 max-w-2xl">
      <h2 className="text-display-lg font-semibold tracking-tight text-ink">Inspections</h2>
      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Recent inspections</h3>
        <div className="space-y-3">
          {INSPECTIONS.map((i) => (
            <button
              key={i.vehicle}
              type="button"
              onClick={() => setSelected(i)}
              className="w-full flex items-center justify-between p-4 rounded-xl border border-hairline bg-bone hover:border-amber transition-colors cursor-pointer text-left"
            >
              <div>
                <span className="text-body font-semibold text-ink">{i.vehicle}</span>
                <p className="text-caption text-body-muted">{i.type} inspection &bull; {i.date}</p>
              </div>
              <span className="px-2.5 py-1 rounded-pill text-[11px] font-semibold bg-amber/15 text-ink capitalize">
                {i.status}
              </span>
            </button>
          ))}
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Inspection Record">
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Vehicle:</span> <strong className="text-ink">{selected.vehicle}</strong></p>
              <p><span className="text-body-muted">Type:</span> <strong className="text-ink">{selected.type}</strong></p>
              <p><span className="text-body-muted">Date:</span> <strong className="text-ink">{selected.date}</strong></p>
              <p><span className="text-body-muted">Odometer:</span> <strong className="text-ink">{selected.mileage}</strong></p>
              <p><span className="text-body-muted">Fuel:</span> <strong className="text-ink">{selected.fuel}</strong></p>
              <p><span className="text-body-muted">Notes:</span> <strong className="text-ink">{selected.notes}</strong></p>
            </div>
            <div className="flex justify-end">
              <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
