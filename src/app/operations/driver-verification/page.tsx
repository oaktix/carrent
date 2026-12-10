"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal, Textarea } from "@/components/ui";
import { useAppStore } from "@/lib/store";

const INITIAL_DRIVERS = [
  { id: "dv-1", driver: "Jane Smith", city: "Glasgow", docs: "UK Licence, Glasgow PHV Badge, Utility Bill", status: "submitted" },
  { id: "dv-2", driver: "Mike Ross", city: "Edinburgh", docs: "UK Licence, Proof of Address (PHV Badge missing)", status: "under-review" },
  { id: "dv-3", driver: "Sarah Lee", city: "Aberdeen", docs: "All 3 required documents verified", status: "approved" },
];

export default function OperationsDriverVerification() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [drivers, setDrivers] = useState(INITIAL_DRIVERS);
  const [selected, setSelected] = useState<(typeof INITIAL_DRIVERS)[number] | null>(null);
  const [notes, setNotes] = useState("");

  useGsapReveal(contentRef, ":scope > *", []);

  const updateStatus = (id: string, status: "approved" | "rejected", name: string) => {
    setDrivers((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)));
    setSelected(null);
    setNotes("");
    notify(`${name}'s verification ${status}`, status === "approved" ? "success" : "info");
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Driver verification</h2>
        <p className="text-caption text-body-muted">Review driving licences, PHV badges, and proof of address.</p>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Driver</th>
                <th className="pb-3 font-semibold text-ink">City</th>
                <th className="pb-3 font-semibold text-ink">Submitted Docs</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {drivers.map((d) => (
                <tr key={d.id} className="hover:bg-bone/60 transition-colors">
                  <td className="py-4 text-body font-medium text-ink">{d.driver}</td>
                  <td className="py-4 text-body text-body-muted">{d.city}</td>
                  <td className="py-4 text-caption text-ink">{d.docs}</td>
                  <td className="py-4">
                    <span
                      className={`px-2.5 py-1 rounded-pill text-[11px] font-semibold capitalize ${
                        d.status === "approved"
                          ? "bg-amber text-white"
                          : d.status === "rejected"
                            ? "bg-crimson/10 text-crimson"
                            : "bg-amber/15 text-ink"
                      }`}
                    >
                      {d.status.replace("-", " ")}
                    </span>
                  </td>
                  <td className="py-4">
                    <Button variant="ghost" size="sm" onClick={() => setSelected(d)}>
                      Inspect Docs
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? `Verify: ${selected.driver}` : "Driver Verification"}>
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Driver:</span> <strong className="text-ink">{selected.driver}</strong></p>
              <p><span className="text-body-muted">Operating Area:</span> <strong className="text-ink">{selected.city}</strong></p>
              <p><span className="text-body-muted">Documents:</span> <strong className="text-ink">{selected.docs}</strong></p>
            </div>
            <Textarea
              label="Review / replacement request reason"
              placeholder="Enter reason if requesting replacement documents…"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            <div className="flex flex-wrap justify-end gap-2.5">
              <Button variant="ghost" onClick={() => updateStatus(selected.id, "rejected", selected.driver)}>
                Request Replacement
              </Button>
              <Button onClick={() => updateStatus(selected.id, "approved", selected.driver)}>
                Approve Driver
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
