"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Input, Modal } from "@/components/ui";
import { useAppStore } from "@/lib/store";

const INITIAL_DEPOSITS = [
  { id: "dep-1", driver: "Jane Smith", vehicle: "2022 Toyota Prius Hybrid", amount: "£500", status: "Held" },
  { id: "dep-2", driver: "Callum Fraser", vehicle: "2021 Ford Focus", amount: "£400", status: "Held" },
];

export default function AdminDeposits() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [deposits, setDeposits] = useState(INITIAL_DEPOSITS);
  const [selected, setSelected] = useState<(typeof INITIAL_DEPOSITS)[number] | null>(null);
  const [deduction, setDeduction] = useState("0");

  useGsapReveal(contentRef, ":scope > *", []);

  const settle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setDeposits((prev) => prev.map((d) => (d.id === selected.id ? { ...d, status: "Settled" } : d)));
    notify(`Deposit settled for ${selected.driver} (deduction £${deduction})`);
    setSelected(null);
    setDeduction("0");
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Security deposits</h2>
        <p className="text-caption text-body-muted">Manage held deposits, deductions, and Stripe refunds.</p>
      </div>

      <div className="space-y-4">
        {deposits.map((d) => (
          <div key={d.id} className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-body font-semibold text-ink">{d.driver} &bull; {d.amount}</h3>
              <p className="text-caption text-body-muted">{d.vehicle}</p>
            </div>
            <div className="flex items-center gap-2.5">
              <span className={`px-2.5 py-1 rounded-pill text-xs font-semibold ${d.status === "Settled" ? "bg-amber text-white" : "bg-amber/15 text-ink"}`}>
                {d.status}
              </span>
              <Button variant="ghost" size="sm" onClick={() => setSelected(d)}>
                {d.status === "Settled" ? "View" : "Settle"}
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Deposit Settlement">
        {selected && (
          <form onSubmit={settle} className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline text-caption">
              <p><span className="text-body-muted">Driver:</span> <strong className="text-ink">{selected.driver}</strong></p>
              <p><span className="text-body-muted">Held Amount:</span> <strong className="text-ink">{selected.amount}</strong></p>
            </div>
            <Input label="Deduction amount (£)" type="number" min={0} value={deduction} onChange={(e) => setDeduction(e.target.value)} />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setSelected(null)}>Cancel</Button>
              {selected.status !== "Settled" && <Button type="submit">Release Refund</Button>}
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
