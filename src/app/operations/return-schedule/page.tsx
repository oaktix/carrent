"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Input, Modal, Textarea } from "@/components/ui";
import { Calendar } from "lucide-react";
import { useAppStore } from "@/lib/store";

const INITIAL_RETURNS = [
  { id: "ret-1", vehicle: "2021 Ford Focus", driver: "Callum Fraser", slot: "Dec 12 • 4:00 PM", deposit: "£400", status: "scheduled" },
  { id: "ret-2", vehicle: "2022 Nissan Leaf", driver: "Amina Patel", slot: "Dec 14 • 11:00 AM", deposit: "£450", status: "scheduled" },
];

export default function OperationsReturnSchedule() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [returns, setReturns] = useState(INITIAL_RETURNS);
  const [selected, setSelected] = useState<(typeof INITIAL_RETURNS)[number] | null>(null);
  const [deduction, setDeduction] = useState("0");
  const [notes, setNotes] = useState("");

  useGsapReveal(contentRef, ":scope > *", []);

  const handleSettle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setReturns((prev) => prev.map((r) => (r.id === selected.id ? { ...r, status: "settled" } : r)));
    notify(`Return finalised & deposit settled for ${selected.vehicle}`);
    setSelected(null);
    setDeduction("0");
    setNotes("");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-3xl">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Return schedule</h2>
        <p className="text-caption text-body-muted">Process vehicle returns and settle security deposits.</p>
      </div>

      <div className="space-y-4">
        {returns.map((r) => (
          <div key={r.id} className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-bone border border-hairline flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5 text-ink" />
              </div>
              <div>
                <h3 className="text-body font-semibold text-ink">{r.vehicle}</h3>
                <p className="text-caption text-body-muted">
                  Driver: {r.driver} &bull; {r.slot} &bull; Deposit {r.deposit}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className={`px-2.5 py-1 rounded-pill text-xs font-semibold capitalize ${r.status === "settled" ? "bg-amber text-white" : "bg-amber/15 text-ink"}`}>
                {r.status}
              </span>
              <Button size="sm" variant="ghost" onClick={() => setSelected(r)}>
                {r.status === "settled" ? "View" : "Process Return"}
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? `Return: ${selected.vehicle}` : "Process Return"}>
        {selected && (
          <form onSubmit={handleSettle} className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-1.5 text-caption">
              <p><span className="text-body-muted">Driver:</span> <strong className="text-ink">{selected.driver}</strong></p>
              <p><span className="text-body-muted">Held Deposit:</span> <strong className="text-ink">{selected.deposit}</strong></p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-bone border border-hairline">
                <span className="block text-[11px] font-semibold uppercase text-body-muted mb-1.5">Handover Baseline</span>
                <img src="/images/vehicles/focus.jpg" alt="Handover baseline" className="w-full h-24 object-cover rounded-lg mb-1.5" />
                <p className="text-[11px] text-body-muted">24,100 mi &bull; 100% fuel &bull; Clean</p>
              </div>
              <div className="p-3 rounded-xl bg-bone border border-hairline">
                <span className="block text-[11px] font-semibold uppercase text-body-muted mb-1.5">Return Evidence</span>
                <img src="/images/vehicles/focus.jpg" alt="Return evidence" className="w-full h-24 object-cover rounded-lg mb-1.5" />
                <p className="text-[11px] text-body-muted">25,040 mi &bull; 100% fuel &bull; Compare marks</p>
              </div>
            </div>
            <Input
              label="Deposit deduction (£)"
              type="number"
              min={0}
              value={deduction}
              onChange={(e) => setDeduction(e.target.value)}
            />
            <Textarea
              label="Return inspection & settlement notes"
              placeholder="Document condition vs handover record…"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setSelected(null)}>Cancel</Button>
              <Button type="submit">Finalise &amp; Settle Deposit</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
