"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Input, Modal, Textarea } from "@/components/ui";
import { Clock } from "lucide-react";
import { useAppStore } from "@/lib/store";

const INITIAL_JOBS = [
  { title: "Brake inspection", vehicle: "Toyota Prius Hybrid", status: "Scheduled", date: "Dec 12" },
  { title: "Oil change", vehicle: "Ford Focus", status: "In Progress", date: "Dec 10" },
];

export default function OwnerMaintenance() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [reportOpen, setReportOpen] = useState(false);
  const [selected, setSelected] = useState<(typeof INITIAL_JOBS)[number] | null>(null);
  const [title, setTitle] = useState("");
  const [vehicle, setVehicle] = useState("Toyota Prius Hybrid");

  useGsapReveal(contentRef, ":scope > *", []);

  const handleReport = (e: React.FormEvent) => {
    e.preventDefault();
    setJobs((prev) => [{ title, vehicle, status: "Scheduled", date: "Today" }, ...prev]);
    setTitle("");
    setReportOpen(false);
    notify("Maintenance job logged");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-2xl">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Maintenance</h2>
        <Button onClick={() => setReportOpen(true)}>Report issue</Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Open jobs</h3>
        <div className="space-y-3">
          {jobs.map((j, idx) => (
            <button
              key={`${j.title}-${idx}`}
              type="button"
              onClick={() => setSelected(j)}
              className="w-full p-4 rounded-xl border border-hairline bg-bone hover:border-amber transition-colors cursor-pointer text-left"
            >
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="text-body font-semibold text-ink">{j.title}</h4>
                <span className="px-2.5 py-0.5 rounded-pill text-[11px] font-semibold bg-amber/15 text-ink">
                  {j.status}
                </span>
              </div>
              <p className="text-caption text-body-muted mb-2">{j.vehicle}</p>
              <div className="flex items-center gap-2 text-caption text-body-muted">
                <Clock className="w-3.5 h-3.5" />
                <span>{j.date}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Modal open={reportOpen} onClose={() => setReportOpen(false)} title="Report Maintenance Issue">
        <form onSubmit={handleReport} className="space-y-4">
          <Input label="Issue title" placeholder="e.g. Rear tyre replacement" value={title} onChange={(e) => setTitle(e.target.value)} required />
          <Input label="Vehicle" value={vehicle} onChange={(e) => setVehicle(e.target.value)} required />
          <Textarea label="Notes" placeholder="Describe the issue…" />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setReportOpen(false)}>Cancel</Button>
            <Button type="submit">Submit job</Button>
          </div>
        </form>
      </Modal>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Maintenance Job">
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Job:</span> <strong className="text-ink">{selected.title}</strong></p>
              <p><span className="text-body-muted">Vehicle:</span> <strong className="text-ink">{selected.vehicle}</strong></p>
              <p><span className="text-body-muted">Status:</span> <strong className="text-ink">{selected.status}</strong></p>
              <p><span className="text-body-muted">Date:</span> <strong className="text-ink">{selected.date}</strong></p>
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
