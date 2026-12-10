"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";

const LOGS = [
  { id: "log-1", action: "fee_settings.updated", actor: "admin@carrent.co.uk", target: "Managed Fleet Fee", time: "10 mins ago", detail: "Changed default fee from 12% to 10%." },
  { id: "log-2", action: "application.approved", actor: "ops@carrent.co.uk", target: "app-1 (Jane Smith)", time: "1 hour ago", detail: "All 3 verification documents verified and approved." },
  { id: "log-3", action: "deposit.held", actor: "stripe_webhook", target: "pi_3Qx91", time: "3 hours ago", detail: "Idempotent Stripe webhook recorded £500 security deposit." },
];

export default function AdminAuditLogs() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<(typeof LOGS)[number] | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
    <div ref={contentRef} className="space-y-8 max-w-4xl">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Audit logs</h2>
        <p className="text-caption text-body-muted">Immutable trail of financial, verification, and administrative actions.</p>
      </div>

      <div className="space-y-3">
        {LOGS.map((l) => (
          <div key={l.id} className="rounded-2xl border border-hairline bg-surface-pearl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="font-mono text-xs font-semibold text-amber">{l.action}</span>
              <p className="text-body font-medium text-ink">{l.target}</p>
              <p className="text-caption text-body-muted">{l.actor} &bull; {l.time}</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setSelected(l)}>Inspect</Button>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Audit Event">
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Event:</span> <strong className="font-mono text-ink">{selected.action}</strong></p>
              <p><span className="text-body-muted">Actor:</span> <strong className="text-ink">{selected.actor}</strong></p>
              <p><span className="text-body-muted">Target:</span> <strong className="text-ink">{selected.target}</strong></p>
              <p><span className="text-body-muted">Timestamp:</span> <strong className="text-ink">{selected.time}</strong></p>
              <p><span className="text-body-muted">Details:</span> <strong className="text-ink">{selected.detail}</strong></p>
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
