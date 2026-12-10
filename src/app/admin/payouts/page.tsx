"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { useAppStore } from "@/lib/store";

const INITIAL_PAYOUTS = [
  { id: "po-1", owner: "Alex Morgan", gross: "£800", fee: "-£80", net: "£720", status: "Pending" },
  { id: "po-2", owner: "Clyde EV Ltd", gross: "£1,050", fee: "-£105", net: "£945", status: "Paid" },
];

export default function AdminPayouts() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [payouts, setPayouts] = useState(INITIAL_PAYOUTS);
  const [selected, setSelected] = useState<(typeof INITIAL_PAYOUTS)[number] | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const release = (id: string, owner: string) => {
    setPayouts((prev) => prev.map((p) => (p.id === id ? { ...p, status: "Paid" } : p)));
    setSelected(null);
    notify(`Payout released to ${owner}`);
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Owner payouts</h2>
        <p className="text-caption text-body-muted">Review owner statements and release Stripe Connect transfers.</p>
      </div>

      <div className="space-y-4">
        {payouts.map((p) => (
          <div key={p.id} className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-body font-semibold text-ink">{p.owner} &bull; {p.net}</h3>
              <p className="text-caption text-body-muted">Gross {p.gross} &bull; Platform fee {p.fee}</p>
            </div>
            <div className="flex items-center gap-2.5">
              <span className={`px-2.5 py-1 rounded-pill text-xs font-semibold ${p.status === "Paid" ? "bg-amber text-white" : "bg-amber/15 text-ink"}`}>
                {p.status}
              </span>
              <Button variant="ghost" size="sm" onClick={() => setSelected(p)}>
                {p.status === "Paid" ? "Statement" : "Review & Pay"}
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Owner Payout Statement">
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <div className="flex justify-between"><span className="text-body-muted">Owner</span><strong className="text-ink">{selected.owner}</strong></div>
              <div className="flex justify-between"><span className="text-body-muted">Gross Rental</span><strong className="text-ink">{selected.gross}</strong></div>
              <div className="flex justify-between"><span className="text-body-muted">Platform Fee</span><strong className="text-ink">{selected.fee}</strong></div>
              <div className="flex justify-between pt-2 border-t border-hairline"><span className="text-ink font-semibold">Net Transfer</span><strong className="text-amber">{selected.net}</strong></div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
              {selected.status !== "Paid" && (
                <Button onClick={() => release(selected.id, selected.owner)}>Release Payout</Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
