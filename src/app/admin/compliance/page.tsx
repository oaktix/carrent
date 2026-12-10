"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { useAppStore } from "@/lib/store";

const INITIAL_ITEMS = [
  { id: "cmp-1", entity: "2021 Volkswagen Transporter", issue: "MOT expiring in 10 days", owner: "Tay Fleet Co", status: "Warning" },
  { id: "cmp-2", entity: "Driver: Mike Ross", issue: "Glasgow PHV Badge awaiting review", owner: "Driver Verification", status: "Pending" },
];

export default function AdminCompliance() {
  const { notify, autoPauseOnExpiry, setAutoPauseOnExpiry } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [selected, setSelected] = useState<(typeof INITIAL_ITEMS)[number] | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const updateItem = (id: string, status: string, entity: string) => {
    setItems((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
    setSelected(null);
    notify(`${entity} compliance marked ${status}`);
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-display-lg font-semibold tracking-tight text-ink">Compliance</h2>
          <p className="text-caption text-body-muted">Monitor expiry alerts and enforce listing/rental compliance blocks.</p>
        </div>
        <label className="inline-flex items-center gap-2.5 px-4 py-2 rounded-pill border border-hairline bg-surface-pearl cursor-pointer text-caption font-semibold text-ink">
          <input
            type="checkbox"
            checked={autoPauseOnExpiry}
            onChange={(e) => {
              setAutoPauseOnExpiry(e.target.checked);
              notify(`Auto-pause on expiry ${e.target.checked ? "enabled" : "disabled"}`);
            }}
            className="accent-amber"
          />
          Auto-pause expired listings
        </label>
      </div>

      <div className="space-y-4">
        {items.map((c) => (
          <div key={c.id} className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-body font-semibold text-ink">{c.entity}</h3>
              <p className="text-caption text-body-muted">{c.issue} &bull; {c.owner}</p>
            </div>
            <div className="flex items-center gap-2.5">
              <span className={`px-2.5 py-1 rounded-pill text-xs font-semibold ${c.status === "Cleared" ? "bg-amber text-white" : "bg-crimson/10 text-crimson"}`}>
                {c.status}
              </span>
              <Button variant="ghost" size="sm" onClick={() => setSelected(c)}>Review</Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Compliance Review">
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Subject:</span> <strong className="text-ink">{selected.entity}</strong></p>
              <p><span className="text-body-muted">Alert:</span> <strong className="text-ink">{selected.issue}</strong></p>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => updateItem(selected.id, "Suspended", selected.entity)}>Suspend Listing</Button>
              <Button onClick={() => updateItem(selected.id, "Cleared", selected.entity)}>Mark Cleared</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
