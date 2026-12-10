"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { useAppStore } from "@/lib/store";

const INITIAL_FLEET = [
  { id: "av-1", vehicle: "2022 Toyota Prius Hybrid", status: "available", blocked: "None" },
  { id: "av-2", vehicle: "2021 Ford Focus", status: "booked", blocked: "Booked until Dec 20" },
  { id: "av-3", vehicle: "2023 Tesla Model 3", status: "maintenance", blocked: "Service Dec 10 – Dec 12" },
];

export default function OwnerAvailability() {
  const { notify } = useAppStore();
  const [fleet, setFleet] = useState(INITIAL_FLEET);
  const [selected, setSelected] = useState<(typeof INITIAL_FLEET)[number] | null>(null);
  const [statusDraft, setStatusDraft] = useState("available");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleBlockDates = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || !endDate) {
      notify("Please select both dates", "error");
      return;
    }
    setFleet((prev) =>
      prev.map((v, idx) =>
        idx === 0 ? { ...v, status: "blocked", blocked: `${startDate} to ${endDate}` } : v
      )
    );
    notify(`Blocked availability from ${startDate} to ${endDate}`, "success");
    setStartDate("");
    setEndDate("");
  };

  const openModal = (v: (typeof INITIAL_FLEET)[number]) => {
    setSelected(v);
    setStatusDraft(v.status);
  };

  const saveStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setFleet((prev) =>
      prev.map((v) => (v.id === selected.id ? { ...v, status: statusDraft } : v))
    );
    notify(`${selected.vehicle} set to ${statusDraft}`);
    setSelected(null);
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-2xl">
      <h2 className="text-display-lg font-semibold tracking-tight text-ink">Availability</h2>
      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Vehicle availability</h3>
        <div className="space-y-3">
          {fleet.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => openModal(v)}
              className="w-full flex items-center justify-between p-3.5 rounded-xl border border-hairline bg-bone hover:border-amber transition-colors cursor-pointer text-left"
            >
              <div>
                <span className="text-body font-medium text-ink block">{v.vehicle}</span>
                <span className="text-xs text-body-muted">{v.blocked}</span>
              </div>
              <span
                className={`px-3 py-1 rounded-pill text-[11px] font-semibold capitalize ${
                  v.status === "available"
                    ? "bg-amber text-white"
                    : "bg-crimson/10 text-crimson"
                }`}
              >
                {v.status}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-2">Block dates</h3>
        <p className="text-caption text-body-muted mb-4">Mark your vehicle as unavailable for specific dates.</p>
        <form onSubmit={handleBlockDates} className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-end gap-3">
            <div className="flex-1">
              <label className="text-caption font-semibold text-ink block mb-1">From</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="h-11 w-full rounded-lg border border-hairline-strong bg-bone text-ink px-3 focus:outline-none focus:ring-2 focus:ring-amber"
              />
            </div>
            <div className="flex-1">
              <label className="text-caption font-semibold text-ink block mb-1">To</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="h-11 w-full rounded-lg border border-hairline-strong bg-bone text-ink px-3 focus:outline-none focus:ring-2 focus:ring-amber"
              />
            </div>
            <Button size="sm" type="submit">Block</Button>
          </div>
        </form>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? selected.vehicle : "Availability"}>
        {selected && (
          <form onSubmit={saveStatus} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-caption font-semibold text-ink">Availability status</label>
              <select
                value={statusDraft}
                onChange={(e) => setStatusDraft(e.target.value)}
                className="h-12 w-full rounded-lg border border-hairline-strong bg-bone text-ink px-4 text-body focus:outline-none focus:ring-2 focus:ring-amber"
              >
                <option value="available">Available</option>
                <option value="booked">Booked</option>
                <option value="maintenance">Maintenance</option>
                <option value="blocked">Blocked</option>
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setSelected(null)}>Cancel</Button>
              <Button type="submit">Update Status</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
