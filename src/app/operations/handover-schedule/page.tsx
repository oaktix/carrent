"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { Calendar, CheckCircle2 } from "lucide-react";
import { useAppStore } from "@/lib/store";

const INITIAL_HANDOVERS = [
  { id: "h1", vehicle: "2022 Toyota Prius Hybrid", driver: "Jane Smith", slot: "Today • 2:00 PM", hub: "Glasgow Depot", status: "scheduled" },
  { id: "h2", vehicle: "2023 Tesla Model 3", driver: "Marcus Reid", slot: "Tomorrow • 10:00 AM", hub: "Aberdeen Hub", status: "scheduled" },
];

export default function OperationsHandoverSchedule() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState(INITIAL_HANDOVERS);
  const [selected, setSelected] = useState<(typeof INITIAL_HANDOVERS)[number] | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const markComplete = (id: string, vehicle: string) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status: "completed" } : i)));
    setSelected(null);
    notify(`Handover completed for ${vehicle}`);
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-3xl">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Handover schedule</h2>
        <p className="text-caption text-body-muted">Coordinate key collection and digital handover inspections.</p>
      </div>

      <div className="space-y-4">
        {items.map((h) => (
          <div key={h.id} className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-bone border border-hairline flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5 text-ink" />
              </div>
              <div>
                <h3 className="text-body font-semibold text-ink">{h.vehicle}</h3>
                <p className="text-caption text-body-muted">
                  Driver: {h.driver} &bull; {h.slot} &bull; {h.hub}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className={`px-2.5 py-1 rounded-pill text-xs font-semibold capitalize ${h.status === "completed" ? "bg-amber text-white" : "bg-amber/15 text-ink"}`}>
                {h.status}
              </span>
              <Button size="sm" variant="ghost" onClick={() => setSelected(h)}>
                Manage
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Handover Details">
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Vehicle:</span> <strong className="text-ink">{selected.vehicle}</strong></p>
              <p><span className="text-body-muted">Driver:</span> <strong className="text-ink">{selected.driver}</strong></p>
              <p><span className="text-body-muted">Scheduled Slot:</span> <strong className="text-ink">{selected.slot}</strong></p>
              <p><span className="text-body-muted">Location:</span> <strong className="text-ink">{selected.hub}</strong></p>
            </div>
            <div className="flex flex-wrap justify-end gap-2.5">
              <Link href="/operations/inspections">
                <Button variant="ghost" size="sm">Open Inspection Form</Button>
              </Link>
              {selected.status !== "completed" && (
                <Button size="sm" onClick={() => markComplete(selected.id, selected.vehicle)}>
                  <CheckCircle2 className="w-4 h-4 mr-1.5" /> Mark Handed Over
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
