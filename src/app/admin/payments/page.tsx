"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { useAppStore } from "@/lib/store";

const INITIAL_PAYMENTS = [
  { id: "pi_3Qx91", driver: "Jane Smith", desc: "Weekly rental — Toyota Prius", amount: "£280", date: "Dec 10, 2026", status: "Succeeded" },
  { id: "pi_3Qw40", driver: "Marcus Reid", desc: "Weekly rental — Tesla Model 3", amount: "£350", date: "Dec 9, 2026", status: "Succeeded" },
  { id: "pi_3Qv19", driver: "Callum Fraser", desc: "Security deposit — Ford Focus", amount: "£400", date: "Dec 8, 2026", status: "Succeeded" },
];

export default function AdminPayments() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [payments, setPayments] = useState(INITIAL_PAYMENTS);
  const [selected, setSelected] = useState<(typeof INITIAL_PAYMENTS)[number] | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const issueRefund = (id: string) => {
    setPayments((prev) => prev.map((p) => (p.id === id ? { ...p, status: "Refunded" } : p)));
    setSelected(null);
    notify(`Refund issued via Stripe for ${id}`);
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Payments</h2>
        <p className="text-caption text-body-muted">Inspect verified Stripe payment intents and issue refunds.</p>
      </div>

      <div className="space-y-4">
        {payments.map((p) => (
          <div key={p.id} className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-body font-semibold text-ink">{p.driver} &bull; {p.amount}</h3>
              <p className="text-caption text-body-muted">{p.desc} &bull; <span className="font-mono text-xs">{p.id}</span></p>
            </div>
            <div className="flex items-center gap-2.5">
              <span className={`px-2.5 py-1 rounded-pill text-xs font-semibold ${p.status === "Succeeded" ? "bg-amber text-white" : "bg-crimson/10 text-crimson"}`}>
                {p.status}
              </span>
              <Button variant="ghost" size="sm" onClick={() => setSelected(p)}>Inspect</Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Stripe Payment Intent">
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Intent ID:</span> <strong className="text-ink font-mono">{selected.id}</strong></p>
              <p><span className="text-body-muted">Driver:</span> <strong className="text-ink">{selected.driver}</strong></p>
              <p><span className="text-body-muted">Description:</span> <strong className="text-ink">{selected.desc}</strong></p>
              <p><span className="text-body-muted">Amount:</span> <strong className="text-ink">{selected.amount}</strong></p>
              <p><span className="text-body-muted">Date:</span> <strong className="text-ink">{selected.date}</strong></p>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
              {selected.status === "Succeeded" && (
                <Button variant="destructive" onClick={() => issueRefund(selected.id)}>Issue Stripe Refund</Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
