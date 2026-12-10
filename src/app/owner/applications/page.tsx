"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const INITIAL_APPS = [
  { id: "a1", driver: "Jane Smith", vehicle: "Toyota Prius Hybrid", status: "pending", date: "Dec 10, 2026", docs: "UK Licence, PHV Badge, Proof of Address" },
  { id: "a2", driver: "Mike Ross", vehicle: "Ford Focus", status: "under-review", date: "Dec 11, 2026", docs: "UK Licence, Proof of Address" },
  { id: "a3", driver: "Sarah Lee", vehicle: "Tesla Model 3", status: "approved", date: "Dec 9, 2026", docs: "All 3 documents verified" },
];

export default function OwnerApplications() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [apps, setApps] = useState(INITIAL_APPS);
  const [selected, setSelected] = useState<(typeof INITIAL_APPS)[number] | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const updateStatus = (id: string, status: "approved" | "rejected", driver: string) => {
    setApps((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    setSelected(null);
    notify(`Application from ${driver} ${status}`, status === "approved" ? "success" : "info");
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <h2 className="text-display-lg font-semibold tracking-tight text-ink">Applications</h2>
      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Driver</th>
                <th className="pb-3 font-semibold text-ink">Vehicle</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Date</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {apps.map((a) => (
                <tr key={a.id} className="hover:bg-bone/60 transition-colors">
                  <td className="py-4 text-body text-ink font-medium">{a.driver}</td>
                  <td className="py-4 text-body text-ink">{a.vehicle}</td>
                  <td className="py-4">
                    <span
                      className={`px-2.5 py-1 rounded-pill text-[11px] font-semibold ${
                        a.status === "approved"
                          ? "bg-amber text-white"
                          : a.status === "rejected"
                            ? "bg-crimson/10 text-crimson"
                            : "bg-amber/15 text-ink"
                      }`}
                    >
                      {a.status.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                    </span>
                  </td>
                  <td className="py-4 text-body text-body-muted">{a.date}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      {a.status === "pending" || a.status === "under-review" ? (
                        <>
                          <Button size="sm" onClick={() => updateStatus(a.id, "approved", a.driver)}>
                            Approve
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => updateStatus(a.id, "rejected", a.driver)}>
                            Reject
                          </Button>
                        </>
                      ) : (
                        <Button variant="ghost" size="sm" onClick={() => setSelected(a)}>
                          Review <ChevronRight className="w-3 h-3 ml-1" />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Application Summary">
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Driver:</span> <strong className="text-ink">{selected.driver}</strong></p>
              <p><span className="text-body-muted">Vehicle:</span> <strong className="text-ink">{selected.vehicle}</strong></p>
              <p><span className="text-body-muted">Submitted:</span> <strong className="text-ink">{selected.date}</strong></p>
              <p><span className="text-body-muted">Documents:</span> <strong className="text-ink">{selected.docs}</strong></p>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
