"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal, Textarea } from "@/components/ui";
import { useAppStore } from "@/lib/store";

const INITIAL_DISPUTES = [
  { id: "dsp-1", title: "Return scuff deduction (£120)", driver: "Callum Fraser", vehicle: "2021 Ford Focus", summary: "Driver disputes rear bumper mark; handover vs return photos attached.", status: "Open" },
  { id: "dsp-2", title: "Late weekly payment fee", driver: "Marcus Reid", vehicle: "2023 Tesla Model 3", summary: "Bank card expired during scheduled billing; card now updated.", status: "Resolved" },
];

export default function AdminDisputes() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [disputes, setDisputes] = useState(INITIAL_DISPUTES);
  const [selected, setSelected] = useState<(typeof INITIAL_DISPUTES)[number] | null>(null);
  const [resolution, setResolution] = useState("");

  useGsapReveal(contentRef, ":scope > *", []);

  const resolve = (id: string, outcome: string) => {
    setDisputes((prev) => prev.map((d) => (d.id === id ? { ...d, status: "Resolved" } : d)));
    setSelected(null);
    setResolution("");
    notify(`Dispute ${id} resolved (${outcome})`);
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Disputes</h2>
        <p className="text-caption text-body-muted">Review deposit, damage, and billing disputes with audit trail.</p>
      </div>

      <div className="space-y-4">
        {disputes.map((d) => (
          <div key={d.id} className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-body font-semibold text-ink">{d.title}</h3>
              <p className="text-caption text-body-muted">{d.driver} &bull; {d.vehicle}</p>
            </div>
            <div className="flex items-center gap-2.5">
              <span className={`px-2.5 py-1 rounded-pill text-xs font-semibold ${d.status === "Resolved" ? "bg-amber text-white" : "bg-crimson/10 text-crimson"}`}>
                {d.status}
              </span>
              <Button variant="ghost" size="sm" onClick={() => setSelected(d)}>
                {d.status === "Resolved" ? "View" : "Resolve"}
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? selected.title : "Dispute"}>
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Driver:</span> <strong className="text-ink">{selected.driver}</strong></p>
              <p><span className="text-body-muted">Vehicle:</span> <strong className="text-ink">{selected.vehicle}</strong></p>
              <p className="text-body-muted pt-1">{selected.summary}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-2.5 rounded-xl bg-bone border border-hairline">
                <span className="block text-[11px] font-semibold text-body-muted mb-1">Handover Photo</span>
                <img src="/images/vehicles/focus.jpg" alt="Handover" className="w-full h-24 object-cover rounded-lg" />
              </div>
              <div className="p-2.5 rounded-xl bg-bone border border-hairline">
                <span className="block text-[11px] font-semibold text-body-muted mb-1">Return Photo</span>
                <img src="/images/vehicles/focus.jpg" alt="Return" className="w-full h-24 object-cover rounded-lg" />
              </div>
            </div>
            {selected.status !== "Resolved" && (
              <Textarea label="Resolution notes" placeholder="Record decision and reason…" value={resolution} onChange={(e) => setResolution(e.target.value)} />
            )}
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
              {selected.status !== "Resolved" && (
                <>
                  <Button variant="ghost" onClick={() => resolve(selected.id, "Driver Favoured")}>Waive Charge</Button>
                  <Button onClick={() => resolve(selected.id, "Deduction Upheld")}>Confirm Deduction</Button>
                </>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
