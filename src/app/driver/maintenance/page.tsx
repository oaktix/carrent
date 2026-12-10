"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Input, Modal, Textarea } from "@/components/ui";
import { Clock } from "lucide-react";
import { useAppStore } from "@/lib/store";

const INITIAL_TICKETS = [
  { id: "mt-1", title: "Brake squeal", category: "Mechanical", urgency: "Medium", vehicle: "2022 Toyota Prius Hybrid", status: "Reported", date: "Dec 10", notes: "Noticeable squeal when braking at low speed." },
  { id: "mt-2", title: "Tyre rotation", category: "Mechanical", urgency: "Low", vehicle: "2022 Toyota Prius Hybrid", status: "Scheduled", date: "Dec 12", notes: "Routine 10k-mile rotation booked." },
];

export default function DriverMaintenance() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [reportOpen, setReportOpen] = useState(false);
  const [selected, setSelected] = useState<(typeof INITIAL_TICKETS)[number] | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Mechanical");
  const [urgency, setUrgency] = useState("Medium");
  const [notes, setNotes] = useState("");

  useGsapReveal(contentRef, ":scope > *", []);

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    setTickets((prev) => [
      {
        id: `mt-${Date.now()}`,
        title: title || `${category} issue`,
        category,
        urgency,
        vehicle: "2022 Toyota Prius Hybrid",
        status: "Reported",
        date: "Today",
        notes,
      },
      ...prev,
    ]);
    setTitle("");
    setNotes("");
    setReportOpen(false);
    notify("Maintenance report submitted");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-display-lg font-semibold tracking-tight text-ink">Maintenance</h2>
          <p className="text-caption text-body-muted">Report vehicle issues and track scheduled repairs.</p>
        </div>
        <Button onClick={() => setReportOpen(true)}>Report issue</Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Maintenance tickets</h3>
        <div className="space-y-3">
          {tickets.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelected(t)}
              className="w-full p-4 rounded-xl border border-hairline bg-bone hover:border-amber transition-colors cursor-pointer text-left"
            >
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="text-body font-semibold text-ink">{t.title}</h4>
                <span className="px-2.5 py-0.5 rounded-pill text-[11px] font-semibold bg-amber/15 text-ink">
                  {t.status}
                </span>
              </div>
              <p className="text-caption text-body-muted mb-2">{t.vehicle} &bull; {t.category} ({t.urgency})</p>
              <div className="flex items-center gap-2 text-caption text-body-muted">
                <Clock className="w-3.5 h-3.5" />
                <span>{t.date}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Modal open={reportOpen} onClose={() => setReportOpen(false)} title="Report Maintenance Issue">
        <form onSubmit={handleSubmitReport} className="space-y-4">
          <Input
            label="Issue summary"
            placeholder="e.g. Front-left tyre pressure warning"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-caption font-semibold text-ink">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-12 w-full rounded-lg border border-hairline-strong bg-bone text-ink px-3 text-body focus:outline-none focus:ring-2 focus:ring-amber"
              >
                <option>Mechanical</option>
                <option>Body damage</option>
                <option>Interior</option>
                <option>Other</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-caption font-semibold text-ink">Urgency</label>
              <select
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
                className="h-12 w-full rounded-lg border border-hairline-strong bg-bone text-ink px-3 text-body focus:outline-none focus:ring-2 focus:ring-amber"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Emergency</option>
              </select>
            </div>
          </div>
          <Textarea
            label="Description"
            placeholder="Describe what happened and whether the vehicle is safe to drive…"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            required
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setReportOpen(false)}>Cancel</Button>
            <Button type="submit">Submit report</Button>
          </div>
        </form>
      </Modal>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? selected.title : "Ticket"}>
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Vehicle:</span> <strong className="text-ink">{selected.vehicle}</strong></p>
              <p><span className="text-body-muted">Category / Urgency:</span> <strong className="text-ink">{selected.category} &bull; {selected.urgency}</strong></p>
              <p><span className="text-body-muted">Status:</span> <strong className="text-ink">{selected.status}</strong></p>
              <p><span className="text-body-muted">Notes:</span> <strong className="text-ink">{selected.notes || "No notes"}</strong></p>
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
