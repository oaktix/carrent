"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { useAppStore } from "@/lib/store";

const INITIAL_INSPECTIONS = [
  {
    id: "in-1",
    vehicle: "2022 Toyota Prius Hybrid",
    type: "Handover",
    date: "Dec 1, 2026",
    mileage: "12,400 miles",
    fuel: "100%",
    notes: "Exterior clean, tyres 6mm+, PHV plate & disc verified.",
    acknowledged: true,
  },
  {
    id: "in-2",
    vehicle: "2022 Toyota Prius Hybrid",
    type: "Mid-term Check",
    date: "Dec 10, 2026",
    mileage: "13,120 miles",
    fuel: "75%",
    notes: "Routine check completed. No new marks reported.",
    acknowledged: false,
  },
];

export default function DriverInspections() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [inspections, setInspections] = useState(INITIAL_INSPECTIONS);
  const [selected, setSelected] = useState<(typeof INITIAL_INSPECTIONS)[number] | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleAcknowledge = (id: string) => {
    setInspections((prev) => prev.map((i) => (i.id === id ? { ...i, acknowledged: true } : i)));
    setSelected((prev) => (prev && prev.id === id ? { ...prev, acknowledged: true } : prev));
    notify("Inspection acknowledged");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-3xl">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Inspections</h2>
        <p className="text-caption text-body-muted">Review and acknowledge digital handover and return records.</p>
      </div>

      <div className="space-y-4">
        {inspections.map((i) => (
          <div
            key={i.id}
            className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-bone border border-hairline flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-ink" />
              </div>
              <div>
                <h3 className="text-body font-semibold text-ink">{i.vehicle}</h3>
                <p className="text-caption text-body-muted">
                  {i.type} &bull; {i.date} &bull; {i.mileage}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span
                className={`px-2.5 py-1 rounded-pill text-xs font-semibold ${
                  i.acknowledged ? "bg-amber text-white" : "bg-amber/15 text-ink"
                }`}
              >
                {i.acknowledged ? "Acknowledged" : "Needs Acknowledgement"}
              </span>
              <Button size="sm" variant="ghost" onClick={() => setSelected(i)}>
                View Report
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Inspection Report">
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Vehicle:</span> <strong className="text-ink">{selected.vehicle}</strong></p>
              <p><span className="text-body-muted">Inspection Type:</span> <strong className="text-ink">{selected.type}</strong></p>
              <p><span className="text-body-muted">Date:</span> <strong className="text-ink">{selected.date}</strong></p>
              <p><span className="text-body-muted">Odometer:</span> <strong className="text-ink">{selected.mileage}</strong></p>
              <p><span className="text-body-muted">Fuel / Charge:</span> <strong className="text-ink">{selected.fuel}</strong></p>
              <p><span className="text-body-muted">Notes:</span> <strong className="text-ink">{selected.notes}</strong></p>
            </div>
            <div className="flex justify-end gap-2.5">
              <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
              {!selected.acknowledged && (
                <Button onClick={() => handleAcknowledge(selected.id)}>
                  <CheckCircle2 className="w-4 h-4 mr-1.5" /> Acknowledge Report
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
