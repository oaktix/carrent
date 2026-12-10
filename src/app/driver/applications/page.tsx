"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore, type RentalApplication } from "@/lib/store";

export default function DriverApplications() {
  const { applications, updateApplicationStatus } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<RentalApplication | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
    <div ref={contentRef} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-display-lg font-semibold tracking-tight text-ink">Applications</h2>
          <p className="text-caption text-body-muted">Track and manage your submitted vehicle rental requests.</p>
        </div>
        <Link href="/browse">
          <Button>
            Apply for vehicle <ChevronRight className="w-4 h-4 ml-1.5" />
          </Button>
        </Link>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Vehicle</th>
                <th className="pb-3 font-semibold text-ink">Rate</th>
                <th className="pb-3 font-semibold text-ink">Term</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {applications.map((app) => (
                <tr key={app.id} className="hover:bg-bone/60 transition-colors">
                  <td className="py-4 text-body font-medium text-ink">{app.vehicleTitle}</td>
                  <td className="py-4 text-body text-ink">{app.weeklyRate}/wk</td>
                  <td className="py-4 text-body text-body-muted">{app.term}</td>
                  <td className="py-4">
                    <span
                      className={`px-2.5 py-1 rounded-pill text-[11px] font-semibold capitalize ${
                        app.status === "approved"
                          ? "bg-amber text-white"
                          : app.status === "rejected"
                            ? "bg-crimson/10 text-crimson"
                            : "bg-amber/15 text-ink"
                      }`}
                    >
                      {app.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <Button variant="ghost" size="sm" onClick={() => setSelected(app)}>
                      Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Application Details">
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Vehicle:</span> <strong className="text-ink">{selected.vehicleTitle}</strong></p>
              <p><span className="text-body-muted">Weekly Rate:</span> <strong className="text-ink">{selected.weeklyRate}/wk</strong></p>
              <p><span className="text-body-muted">Preferred Start:</span> <strong className="text-ink">{selected.startDate}</strong></p>
              <p><span className="text-body-muted">Term:</span> <strong className="text-ink">{selected.term}</strong></p>
              <p><span className="text-body-muted">Verification:</span> <strong className="text-ink">{selected.docsStatus}</strong></p>
              <p><span className="text-body-muted">Status:</span> <strong className="text-ink capitalize">{selected.status}</strong></p>
            </div>
            <div className="flex flex-wrap justify-end gap-2.5">
              {selected.status === "pending" && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    updateApplicationStatus(selected.id, "rejected");
                    setSelected(null);
                  }}
                >
                  Withdraw Request
                </Button>
              )}
              <Link href="/driver/verification">
                <Button size="sm">Check Verification</Button>
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
