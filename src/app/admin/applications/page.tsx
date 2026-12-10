"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal, Textarea } from "@/components/ui";
import { useAppStore, type RentalApplication } from "@/lib/store";

export default function AdminApplications() {
  const { applications, updateApplicationStatus } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<RentalApplication | null>(null);
  const [overrideReason, setOverrideReason] = useState("");

  useGsapReveal(contentRef, ":scope > *", []);

  return (
    <div ref={contentRef} className="space-y-8">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Applications</h2>
        <p className="text-caption text-body-muted">Review rental requests and record administrative overrides.</p>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Driver</th>
                <th className="pb-3 font-semibold text-ink">Vehicle</th>
                <th className="pb-3 font-semibold text-ink">Verification</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {applications.map((a) => (
                <tr key={a.id} className="hover:bg-bone/60 transition-colors">
                  <td className="py-4 text-body font-medium text-ink">{a.driverName}</td>
                  <td className="py-4 text-body text-ink">{a.vehicleTitle}</td>
                  <td className="py-4 text-caption text-body-muted">{a.docsStatus}</td>
                  <td className="py-4">
                    <span className={`px-2.5 py-1 rounded-pill text-[11px] font-semibold capitalize ${a.status === "approved" ? "bg-amber text-white" : a.status === "rejected" ? "bg-crimson/10 text-crimson" : "bg-amber/15 text-ink"}`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <Button variant="ghost" size="sm" onClick={() => setSelected(a)}>
                      Review
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Application Review">
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Driver:</span> <strong className="text-ink">{selected.driverName}</strong></p>
              <p><span className="text-body-muted">Vehicle:</span> <strong className="text-ink">{selected.vehicleTitle}</strong></p>
              <p><span className="text-body-muted">Start / Term:</span> <strong className="text-ink">{selected.startDate} &bull; {selected.term}</strong></p>
              <p><span className="text-body-muted">Verification:</span> <strong className="text-ink">{selected.docsStatus}</strong></p>
            </div>
            <Textarea
              label="Admin review / override reason (audit logged)"
              placeholder="Optional note or override justification…"
              value={overrideReason}
              onChange={(e) => setOverrideReason(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => { updateApplicationStatus(selected.id, "rejected"); setSelected(null); setOverrideReason(""); }}>
                Reject
              </Button>
              <Button onClick={() => { updateApplicationStatus(selected.id, "approved"); setSelected(null); setOverrideReason(""); }}>
                Approve
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
