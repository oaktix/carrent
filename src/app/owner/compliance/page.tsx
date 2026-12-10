"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Input, Modal } from "@/components/ui";
import { ShieldCheck, AlertCircle } from "lucide-react";
import { useAppStore } from "@/lib/store";

const INITIAL_ITEMS = [
  { id: "c1", vehicle: "2022 Toyota Prius Hybrid", item: "MOT Certificate", expiry: "Aug 14, 2027", status: "valid" },
  { id: "c2", vehicle: "2022 Toyota Prius Hybrid", item: "PHV Plate / Council Licence", expiry: "Jan 12, 2027", status: "expiring" },
  { id: "c3", vehicle: "2023 Tesla Model 3", item: "Hire & Reward Insurance", expiry: "Nov 30, 2027", status: "valid" },
];

export default function OwnerCompliance() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [editing, setEditing] = useState<(typeof INITIAL_ITEMS)[number] | null>(null);
  const [newExpiry, setNewExpiry] = useState("");

  useGsapReveal(contentRef, ":scope > *", []);

  const handleRenew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setItems((prev) =>
      prev.map((c) => (c.id === editing.id ? { ...c, expiry: newExpiry || "Dec 31, 2027", status: "valid" } : c))
    );
    notify(`${editing.item} updated for ${editing.vehicle}`);
    setEditing(null);
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-3xl">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Compliance</h2>
        <p className="text-caption text-body-muted">Track MOTs, private-hire licences, and insurance certificates.</p>
      </div>

      <div className="space-y-3">
        {items.map((c) => (
          <div
            key={c.id}
            className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              {c.status === "valid" ? (
                <ShieldCheck className="w-5 h-5 text-amber shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-crimson shrink-0 mt-0.5" />
              )}
              <div>
                <h3 className="text-body font-semibold text-ink">{c.item}</h3>
                <p className="text-caption text-body-muted">
                  {c.vehicle} &bull; Expires {c.expiry}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span
                className={`px-2.5 py-1 rounded-pill text-xs font-semibold capitalize ${
                  c.status === "valid" ? "bg-amber text-white" : "bg-crimson/10 text-crimson"
                }`}
              >
                {c.status === "valid" ? "Valid" : "Expiring Soon"}
              </span>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setEditing(c);
                  setNewExpiry(c.expiry);
                }}
              >
                Update
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing ? `Update ${editing.item}` : "Update Document"}>
        <form onSubmit={handleRenew} className="space-y-4">
          <Input
            label="New expiry date"
            value={newExpiry}
            onChange={(e) => setNewExpiry(e.target.value)}
            placeholder="e.g. Dec 31, 2027"
            required
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
            <Button type="submit">Save renewal</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
