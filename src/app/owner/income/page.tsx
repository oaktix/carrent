"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { ChevronRight } from "lucide-react";

const PAYOUTS = [
  { date: "Dec 10, 2026", amount: "£720", gross: "£800", fee: "-£80", status: "paid", ref: "po_3Qx91L2eZvKY" },
  { date: "Dec 3, 2026", amount: "£720", gross: "£800", fee: "-£80", status: "paid", ref: "po_3Qw40K2eZvKY" },
  { date: "Nov 26, 2026", amount: "£720", gross: "£800", fee: "-£80", status: "pending", ref: "po_3Qv19J2eZvKY" },
];

export default function OwnerIncome() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<(typeof PAYOUTS)[number] | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
    <div ref={contentRef} className="space-y-8 max-w-3xl">
      <h2 className="text-display-lg font-semibold tracking-tight text-ink">Income &amp; payouts</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Gross income", value: "£2,400" },
          { label: "Platform fee", value: "-£240" },
          { label: "Net payout", value: "£2,160" },
          { label: "Pending", value: "£600" },
        ].map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Payout history</h3>
        <div className="space-y-3">
          {PAYOUTS.map((p) => (
            <button
              key={p.date}
              type="button"
              onClick={() => setSelected(p)}
              className="w-full flex items-center justify-between p-3.5 rounded-xl border border-hairline bg-bone hover:border-amber transition-colors cursor-pointer text-left"
            >
              <div>
                <span className="text-body font-medium text-ink block">{p.date}</span>
                <span className="text-xs text-body-muted font-mono">{p.ref}</span>
              </div>
              <div className="text-right">
                <span className="text-body font-semibold text-ink block tabular-nums">{p.amount}</span>
                <span className={`text-[11px] font-semibold uppercase ${p.status === "paid" ? "text-amber" : "text-body-muted"}`}>
                  {p.status}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-2">Management fee</h3>
        <p className="text-caption text-body-muted mb-4">Standard managed-fleet fee: 10% of gross rental income.</p>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-body font-semibold text-ink">10%</span>
          <span className="text-caption text-body-muted">configurable by administrator</span>
        </div>
        <Link href="/admin/fee-settings" className="block">
          <Button variant="ghost" className="w-full">
            View fee settings <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Payout Statement">
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <div className="flex justify-between"><span className="text-body-muted">Date</span><strong className="text-ink">{selected.date}</strong></div>
              <div className="flex justify-between"><span className="text-body-muted">Gross rental</span><strong className="text-ink">{selected.gross}</strong></div>
              <div className="flex justify-between"><span className="text-body-muted">Management fee (10%)</span><strong className="text-ink">{selected.fee}</strong></div>
              <div className="flex justify-between pt-2 border-t border-hairline"><span className="text-ink font-semibold">Net payout</span><strong className="text-amber">{selected.amount}</strong></div>
            </div>
            <div className="flex justify-end">
              <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-hairline bg-surface-pearl p-4">
      <div className="text-xs font-semibold text-body-muted uppercase tracking-wider">{label}</div>
      <div className="text-lead font-bold text-ink mt-1 tabular-nums">{value}</div>
    </div>
  );
}
