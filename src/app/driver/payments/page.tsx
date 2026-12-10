"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Input, Modal } from "@/components/ui";
import { CreditCard, ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const INITIAL_PAYMENTS = [
  { date: "Dec 3, 2026", description: "Weekly rental", amount: "-£280", status: "succeeded" },
  { date: "Nov 26, 2026", description: "Weekly rental", amount: "-£280", status: "succeeded" },
  { date: "Nov 19, 2026", description: "Security deposit", amount: "-£500", status: "succeeded" },
  { date: "Nov 19, 2026", description: "First rental payment", amount: "-£280", status: "succeeded" },
];

export default function DriverPayments() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [payments, setPayments] = useState(INITIAL_PAYMENTS);
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const [cardLast4, setCardLast4] = useState("4242");
  const [cardInput, setCardInput] = useState("");
  const [paying, setPaying] = useState(false);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleSaveCard = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = cardInput.replace(/\D/g, "");
    const last4 = digits.slice(-4) || "4242";
    setCardLast4(last4);
    setCardInput("");
    setCardModalOpen(false);
    notify(`Card ending in ${last4} saved via Stripe`);
  };

  const handleMakePayment = () => {
    setPaying(true);
    setTimeout(() => {
      setPayments((prev) => [
        { date: "Dec 10, 2026", description: `Weekly rental (•••• ${cardLast4})`, amount: "-£280", status: "succeeded" },
        ...prev,
      ]);
      setPaying(false);
      notify("Weekly payment of £280 succeeded");
    }, 500);
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-display-lg font-semibold tracking-tight text-ink">Payments</h2>
          <p className="text-caption text-body-muted">Default card: Visa •••• {cardLast4}</p>
        </div>
        <Button onClick={() => setCardModalOpen(true)}>
          Update card <ChevronRight className="w-4 h-4 ml-1.5" />
        </Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-body font-semibold text-ink">Next payment</h3>
            <p className="text-caption text-body-muted">Due Dec 17, 2026</p>
          </div>
          <span className="text-display-lg font-bold text-amber tabular-nums">£280</span>
        </div>
        <Button className="w-full" loading={paying} onClick={handleMakePayment}>
          Make payment now <ChevronRight className="w-4 h-4 ml-1.5" />
        </Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Payment history</h3>
        <div className="space-y-3">
          {payments.map((p, idx) => (
            <div key={`${p.date}-${idx}`} className="flex items-center justify-between p-3.5 rounded-xl border border-hairline bg-bone">
              <div className="flex items-center gap-3">
                <CreditCard className="w-4 h-4 text-body-muted" />
                <div>
                  <span className="text-body text-ink">{p.description}</span>
                  <span className="text-[11px] text-body-muted block">{p.date}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-body font-semibold text-ink block tabular-nums">{p.amount}</span>
                <span className="text-[11px] font-semibold text-amber uppercase">{p.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal open={cardModalOpen} onClose={() => setCardModalOpen(false)} title="Update Payment Card">
        <form onSubmit={handleSaveCard} className="space-y-4">
          <Input
            label="Card number (Stripe test)"
            placeholder="4242 4242 4242 4242"
            value={cardInput}
            onChange={(e) => setCardInput(e.target.value)}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Expiry" placeholder="12/28" required />
            <Input label="CVC" placeholder="123" required />
          </div>
          <p className="text-xs text-body-muted">
            Card details are tokenised securely by Stripe and never stored on Carrent servers.
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setCardModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save card</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
