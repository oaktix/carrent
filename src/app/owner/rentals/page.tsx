"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { Car } from "lucide-react";

const RENTALS = [
  { id: "r1", vehicle: "2022 Toyota Prius Hybrid", driver: "Jane Smith", rate: "£280/wk", deposit: "£500", start: "Dec 1, 2026", status: "Active" },
  { id: "r2", vehicle: "2023 Tesla Model 3", driver: "Marcus Reid", rate: "£350/wk", deposit: "£650", start: "Nov 15, 2026", status: "Active" },
];

export default function OwnerRentals() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<(typeof RENTALS)[number] | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
    <div ref={contentRef} className="space-y-8 max-w-4xl">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Rentals</h2>
        <p className="text-caption text-body-muted">Active and historical contracts across your vehicles.</p>
      </div>

      <div className="space-y-4">
        {RENTALS.map((r) => (
          <div
            key={r.id}
            className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-bone border border-hairline flex items-center justify-center shrink-0">
                <Car className="w-5 h-5 text-ink" />
              </div>
              <div>
                <h3 className="text-body font-semibold text-ink">{r.vehicle}</h3>
                <p className="text-caption text-body-muted">
                  Driver: {r.driver} &bull; {r.rate} &bull; Started {r.start}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded-pill text-xs font-semibold bg-amber text-white">{r.status}</span>
              <Button size="sm" variant="ghost" onClick={() => setSelected(r)}>View</Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Rental Contract">
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Vehicle:</span> <strong className="text-ink">{selected.vehicle}</strong></p>
              <p><span className="text-body-muted">Driver:</span> <strong className="text-ink">{selected.driver}</strong></p>
              <p><span className="text-body-muted">Weekly Rate:</span> <strong className="text-ink">{selected.rate}</strong></p>
              <p><span className="text-body-muted">Security Deposit:</span> <strong className="text-ink">{selected.deposit}</strong></p>
              <p><span className="text-body-muted">Start Date:</span> <strong className="text-ink">{selected.start}</strong></p>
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
