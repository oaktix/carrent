"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { Shield } from "lucide-react";
import { useAppStore } from "@/lib/store";

const INITIAL_FLEET = [
  { id: "mf-1", vehicle: "2022 Toyota Prius Hybrid", owner: "Alex Morgan", driver: "Jane Smith", fee: "10%", status: "Active", compliance: "Valid" },
  { id: "mf-2", vehicle: "2023 Tesla Model 3", owner: "Clyde EV Ltd", driver: "Marcus Reid", fee: "10%", status: "Active", compliance: "Valid" },
  { id: "mf-3", vehicle: "2021 Volkswagen Transporter", owner: "Tay Fleet Co", driver: "Unassigned", fee: "12%", status: "Attention", compliance: "MOT due in 10 days" },
];

export default function OperationsManagedFleet() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [fleet, setFleet] = useState(INITIAL_FLEET);
  const [selected, setSelected] = useState<(typeof INITIAL_FLEET)[number] | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const toggleHold = (id: string) => {
    setFleet((prev) =>
      prev.map((f) => {
        if (f.id !== id) return f;
        const next = f.status === "Active" ? "Paused" : "Active";
        notify(`${f.vehicle} marked ${next}`);
        return { ...f, status: next };
      })
    );
    setSelected(null);
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-4xl">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Managed fleet</h2>
        <p className="text-caption text-body-muted">Oversee managed vehicles, assigned drivers, and compliance alerts.</p>
      </div>

      <div className="space-y-4">
        {fleet.map((f) => (
          <div key={f.id} className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-bone border border-hairline flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-ink" />
              </div>
              <div>
                <h3 className="text-body font-semibold text-ink">{f.vehicle}</h3>
                <p className="text-caption text-body-muted">
                  Owner: {f.owner} &bull; Driver: {f.driver} &bull; Compliance: {f.compliance}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className={`px-2.5 py-1 rounded-pill text-xs font-semibold ${f.status === "Active" ? "bg-amber text-white" : "bg-crimson/10 text-crimson"}`}>
                {f.status}
              </span>
              <Button size="sm" variant="ghost" onClick={() => setSelected(f)}>
                Manage
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? selected.vehicle : "Managed Vehicle"}>
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Owner:</span> <strong className="text-ink">{selected.owner}</strong></p>
              <p><span className="text-body-muted">Current Driver:</span> <strong className="text-ink">{selected.driver}</strong></p>
              <p><span className="text-body-muted">Management Fee:</span> <strong className="text-ink">{selected.fee}</strong></p>
              <p><span className="text-body-muted">Compliance:</span> <strong className="text-ink">{selected.compliance}</strong></p>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
              <Button onClick={() => toggleHold(selected.id)}>
                {selected.status === "Active" ? "Pause Operations" : "Activate Vehicle"}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
