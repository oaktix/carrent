"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { Car } from "lucide-react";
import { useAppStore } from "@/lib/store";

const INITIAL_RENTALS = [
  { id: "op-r1", vehicle: "2022 Toyota Prius Hybrid", driver: "Jane Smith", rate: "£280/wk", paymentStatus: "Paid", dunningStage: "Current", status: "Active" },
  { id: "op-r2", vehicle: "2023 Tesla Model 3", driver: "Marcus Reid", rate: "£350/wk", paymentStatus: "Overdue (£350)", dunningStage: "Auto-Retry Scheduled (Day 2)", status: "Overdue" },
];

export default function OperationsRentals() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [rentals, setRentals] = useState(INITIAL_RENTALS);
  const [selected, setSelected] = useState<(typeof INITIAL_RENTALS)[number] | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const markPaid = (id: string) => {
    setRentals((prev) =>
      prev.map((r) => (r.id === id ? { ...r, paymentStatus: "Paid", dunningStage: "Current", status: "Active" } : r))
    );
    notify("Stripe retry succeeded — rental status restored to Active");
    setSelected(null);
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-4xl">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Rentals</h2>
        <p className="text-caption text-body-muted">Monitor active contracts and resolve overdue rental payments.</p>
      </div>

      <div className="space-y-4">
        {rentals.map((r) => (
          <div key={r.id} className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-bone border border-hairline flex items-center justify-center shrink-0">
                <Car className="w-5 h-5 text-ink" />
              </div>
              <div>
                <h3 className="text-body font-semibold text-ink">{r.vehicle}</h3>
                <p className="text-caption text-body-muted">
                  Driver: {r.driver} &bull; {r.rate} &bull; {r.paymentStatus}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className={`px-2.5 py-1 rounded-pill text-xs font-semibold ${r.status === "Active" ? "bg-amber text-white" : "bg-crimson/10 text-crimson"}`}>
                {r.status}
              </span>
              <Button size="sm" variant="ghost" onClick={() => setSelected(r)}>
                Manage
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Manage Rental">
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Vehicle:</span> <strong className="text-ink">{selected.vehicle}</strong></p>
              <p><span className="text-body-muted">Driver:</span> <strong className="text-ink">{selected.driver}</strong></p>
              <p><span className="text-body-muted">Weekly Rate:</span> <strong className="text-ink">{selected.rate}</strong></p>
              <p><span className="text-body-muted">Payment Status:</span> <strong className="text-ink">{selected.paymentStatus}</strong></p>
              <p><span className="text-body-muted">Dunning Stage:</span> <strong className="text-ink">{selected.dunningStage}</strong></p>
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
              {selected.status === "Overdue" && (
                <>
                  <Button
                    variant="ghost"
                    onClick={async () => {
                      await fetch("/api/notifications/send", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          channel: "whatsapp",
                          title: "Payment Reminder",
                          message: `Hi ${selected.driver}, your weekly rental of ${selected.rate} for ${selected.vehicle} is overdue.`,
                        }),
                      });
                      notify(`Rimbra WhatsApp + Push reminder sent to ${selected.driver}`);
                      setSelected(null);
                    }}
                  >
                    Send WhatsApp &amp; Push Reminder
                  </Button>
                  <Button onClick={() => markPaid(selected.id)}>Retry Stripe Charge</Button>
                </>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
