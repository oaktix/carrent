"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal, Textarea } from "@/components/ui";
import { useAppStore } from "@/lib/store";

const INITIAL_VEHICLES = [
  {
    id: "vr-1",
    vehicle: "2022 Toyota Prius Hybrid",
    owner: "Alex Morgan",
    city: "Glasgow",
    rate: "£280/wk",
    deposit: "£500",
    mode: "Managed Fleet",
    docs: "MOT (Aug 2027), Hire & Reward Insurance, PHV Plate",
    img: "/images/vehicles/prius.jpg",
    status: "pending",
  },
  {
    id: "vr-2",
    vehicle: "2021 Ford Focus",
    owner: "Sarah Jenkins",
    city: "Edinburgh",
    rate: "£220/wk",
    deposit: "£400",
    mode: "Self-Managed",
    docs: "MOT (Jun 2027), Insurance Certificate, V5C Logbook",
    img: "/images/vehicles/focus.jpg",
    status: "under-review",
  },
  {
    id: "vr-3",
    vehicle: "2023 Tesla Model 3",
    owner: "Clyde EV Ltd",
    city: "Aberdeen",
    rate: "£350/wk",
    deposit: "£650",
    mode: "Managed Fleet",
    docs: "All compliance documents verified",
    img: "/images/vehicles/model3.jpg",
    status: "approved",
  },
];

export default function OperationsVehicleReview() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);
  const [selected, setSelected] = useState<(typeof INITIAL_VEHICLES)[number] | null>(null);
  const [reason, setReason] = useState("");

  useGsapReveal(contentRef, ":scope > *", []);

  const updateStatus = (id: string, status: "approved" | "rejected", name: string) => {
    setVehicles((prev) => prev.map((v) => (v.id === id ? { ...v, status } : v)));
    setSelected(null);
    setReason("");
    notify(
      status === "approved" ? `${name} approved for marketplace listing` : `${name} rejected`,
      status === "approved" ? "success" : "info"
    );
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Vehicle review</h2>
        <p className="text-caption text-body-muted">Inspect onboarding evidence, rates, and compliance before publishing.</p>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Vehicle</th>
                <th className="pb-3 font-semibold text-ink">Owner</th>
                <th className="pb-3 font-semibold text-ink">Mode</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {vehicles.map((v) => (
                <tr key={v.id} className="hover:bg-bone/60 transition-colors">
                  <td className="py-4 text-body font-medium text-ink">{v.vehicle}</td>
                  <td className="py-4 text-body text-ink">{v.owner}</td>
                  <td className="py-4 text-body text-body-muted">{v.mode}</td>
                  <td className="py-4">
                    <span
                      className={`px-2.5 py-1 rounded-pill text-[11px] font-semibold capitalize ${
                        v.status === "approved"
                          ? "bg-amber text-white"
                          : v.status === "rejected"
                            ? "bg-crimson/10 text-crimson"
                            : "bg-amber/15 text-ink"
                      }`}
                    >
                      {v.status.replace("-", " ")}
                    </span>
                  </td>
                  <td className="py-4">
                    <Button variant="ghost" size="sm" onClick={() => setSelected(v)}>
                      Review Vehicle
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? `Review: ${selected.vehicle}` : "Vehicle Review"}>
        {selected && (
          <div className="space-y-4">
            <div className="h-44 rounded-xl overflow-hidden bg-canvas-parchment border border-hairline">
              <img src={selected.img} alt={selected.vehicle} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Owner:</span> <strong className="text-ink">{selected.owner}</strong></p>
              <p><span className="text-body-muted">City:</span> <strong className="text-ink">{selected.city}</strong></p>
              <p><span className="text-body-muted">Rate / Deposit:</span> <strong className="text-ink">{selected.rate} &bull; {selected.deposit} deposit</strong></p>
              <p><span className="text-body-muted">Management Mode:</span> <strong className="text-ink">{selected.mode}</strong></p>
              <p><span className="text-body-muted">Submitted Evidence:</span> <strong className="text-ink">{selected.docs}</strong></p>
            </div>
            <Textarea
              label="Reviewer notes / rejection reason (optional)"
              placeholder="Add compliance remarks or request replacement documents…"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
            <div className="flex flex-wrap justify-end gap-2.5 pt-2">
              <Button variant="ghost" onClick={() => updateStatus(selected.id, "rejected", selected.vehicle)}>
                Reject / Request Docs
              </Button>
              <Button onClick={() => updateStatus(selected.id, "approved", selected.vehicle)}>
                Approve for Listing
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
