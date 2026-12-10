"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { useAppStore } from "@/lib/store";

const INITIAL_RENTALS = [
  { id: "ar-1", vehicle: "2022 Toyota Prius Hybrid", driver: "Jane Smith", owner: "Alex Morgan", rate: "£280/wk", status: "Active" },
  { id: "ar-2", vehicle: "2023 Tesla Model 3", driver: "Marcus Reid", owner: "Clyde EV Ltd", rate: "£350/wk", status: "Active" },
];

export default function AdminRentals() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [rentals, setRentals] = useState(INITIAL_RENTALS);
  const [selected, setSelected] = useState<(typeof INITIAL_RENTALS)[number] | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const updateStatus = (id: string, status: string, vehicle: string) => {
    setRentals((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    setSelected(null);
    notify(`Rental for ${vehicle} marked ${status}`);
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Rentals</h2>
        <p className="text-caption text-body-muted">Oversee active agreements and rental lifecycle records.</p>
      </div>

      <div className="space-y-4">
        {rentals.map((r) => (
          <div key={r.id} className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-body font-semibold text-ink">{r.vehicle}</h3>
              <p className="text-caption text-body-muted">Driver: {r.driver} &bull; Owner: {r.owner} &bull; {r.rate}</p>
            </div>
            <div className="flex items-center gap-2.5">
              <span className={`px-2.5 py-1 rounded-pill text-xs font-semibold ${r.status === "Active" ? "bg-amber text-white" : "bg-amber/15 text-ink"}`}>
                {r.status}
              </span>
              <Button variant="ghost" size="sm" onClick={() => setSelected(r)}>Inspect</Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Rental Record">
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Vehicle:</span> <strong className="text-ink">{selected.vehicle}</strong></p>
              <p><span className="text-body-muted">Driver:</span> <strong className="text-ink">{selected.driver}</strong></p>
              <p><span className="text-body-muted">Owner:</span> <strong className="text-ink">{selected.owner}</strong></p>
              <p><span className="text-body-muted">Weekly Rate:</span> <strong className="text-ink">{selected.rate}</strong></p>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
              {selected.status === "Active" && (
                <Button onClick={() => updateStatus(selected.id, "Completed", selected.vehicle)}>Mark Completed</Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
