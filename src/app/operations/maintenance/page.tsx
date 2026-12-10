"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Input, Modal } from "@/components/ui";
import { Wrench } from "lucide-react";
import { useAppStore } from "@/lib/store";

const INITIAL_JOBS = [
  { id: "m1", title: "Brake pad replacement", vehicle: "2022 Toyota Prius Hybrid", mechanic: "Clyde Garage Ltd", status: "Scheduled", date: "Dec 12" },
  { id: "m2", title: "Annual PHV safety check", vehicle: "2023 Tesla Model 3", mechanic: "Unassigned", status: "Open", date: "Dec 13" },
  { id: "m3", title: "Tyre rotation & alignment", vehicle: "2021 Volkswagen Transporter", mechanic: "Dundee Tyres", status: "In Progress", date: "Dec 10" },
];

export default function OperationsMaintenance() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [selected, setSelected] = useState<(typeof INITIAL_JOBS)[number] | null>(null);
  const [mechanic, setMechanic] = useState("");
  const [status, setStatus] = useState("In Progress");

  useGsapReveal(contentRef, ":scope > *", []);

  const openModal = (job: (typeof INITIAL_JOBS)[number]) => {
    setSelected(job);
    setMechanic(job.mechanic);
    setStatus(job.status);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setJobs((prev) =>
      prev.map((j) => (j.id === selected.id ? { ...j, mechanic, status } : j))
    );
    notify(`Updated work order: ${selected.title}`);
    setSelected(null);
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-3xl">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Maintenance</h2>
        <p className="text-caption text-body-muted">Assign service partners and track open maintenance work orders.</p>
      </div>

      <div className="space-y-4">
        {jobs.map((j) => (
          <div key={j.id} className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-bone border border-hairline flex items-center justify-center shrink-0">
                <Wrench className="w-5 h-5 text-ink" />
              </div>
              <div>
                <h3 className="text-body font-semibold text-ink">{j.title}</h3>
                <p className="text-caption text-body-muted">
                  {j.vehicle} &bull; Partner: {j.mechanic} &bull; {j.date}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className={`px-2.5 py-1 rounded-pill text-xs font-semibold ${j.status === "Completed" ? "bg-amber text-white" : "bg-amber/15 text-ink"}`}>
                {j.status}
              </span>
              <Button size="sm" variant="ghost" onClick={() => openModal(j)}>
                Update Job
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? selected.title : "Work Order"}>
        {selected && (
          <form onSubmit={handleSave} className="space-y-4">
            <Input
              label="Assigned mechanic / service partner"
              value={mechanic}
              onChange={(e) => setMechanic(e.target.value)}
              required
            />
            <div className="flex flex-col gap-1.5">
              <label className="text-caption font-semibold text-ink">Work order status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="h-12 w-full rounded-lg border border-hairline-strong bg-bone text-ink px-4 text-body focus:outline-none focus:ring-2 focus:ring-amber"
              >
                <option value="Open">Open</option>
                <option value="Scheduled">Scheduled</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setSelected(null)}>Cancel</Button>
              <Button type="submit">Save Work Order</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
