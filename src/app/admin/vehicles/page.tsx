"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Input, Modal } from "@/components/ui";
import { useAppStore } from "@/lib/store";

const INITIAL_VEHICLES = [
  { id: "v1", title: "2022 Toyota Prius Hybrid", owner: "Alex Morgan", city: "Glasgow", rate: "£280/wk", status: "Approved", img: "/images/vehicles/prius.jpg" },
  { id: "v2", title: "2021 Ford Focus", owner: "Sarah Jenkins", city: "Edinburgh", rate: "£220/wk", status: "Pending", img: "/images/vehicles/focus.jpg" },
  { id: "v3", title: "2023 Tesla Model 3", owner: "Clyde EV Ltd", city: "Aberdeen", rate: "£350/wk", status: "Approved", img: "/images/vehicles/model3.jpg" },
];

export default function AdminVehicles() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);
  const [selected, setSelected] = useState<(typeof INITIAL_VEHICLES)[number] | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newOwner, setNewOwner] = useState("");
  const [newRate, setNewRate] = useState("£280/wk");

  useGsapReveal(contentRef, ":scope > *", []);

  const updateStatus = (id: string, status: string, title: string) => {
    setVehicles((prev) => prev.map((v) => (v.id === id ? { ...v, status } : v)));
    setSelected(null);
    notify(`${title} marked ${status}`);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setVehicles((prev) => [
      { id: `v-${Date.now()}`, title: newTitle, owner: newOwner, city: "Glasgow", rate: newRate, status: "Approved", img: "/images/vehicles/prius.jpg" },
      ...prev,
    ]);
    notify(`${newTitle} added to platform fleet`);
    setNewTitle("");
    setNewOwner("");
    setAddOpen(false);
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-display-lg font-semibold tracking-tight text-ink">Vehicles</h2>
          <p className="text-caption text-body-muted">Inspect, approve, or suspend fleet vehicles.</p>
        </div>
        <Button onClick={() => setAddOpen(true)}>Add vehicle</Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Vehicle</th>
                <th className="pb-3 font-semibold text-ink">Owner</th>
                <th className="pb-3 font-semibold text-ink">Rate</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {vehicles.map((v) => (
                <tr key={v.id} className="hover:bg-bone/60 transition-colors">
                  <td className="py-4 text-body font-medium text-ink">{v.title}</td>
                  <td className="py-4 text-body text-ink">{v.owner}</td>
                  <td className="py-4 text-body text-ink">{v.rate}</td>
                  <td className="py-4">
                    <span className={`px-2.5 py-1 rounded-pill text-[11px] font-semibold ${v.status === "Approved" ? "bg-amber text-white" : v.status === "Suspended" ? "bg-crimson/10 text-crimson" : "bg-amber/15 text-ink"}`}>
                      {v.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <Button variant="ghost" size="sm" onClick={() => setSelected(v)}>
                      Inspect
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? selected.title : "Vehicle"}>
        {selected && (
          <div className="space-y-4">
            <div className="h-44 rounded-xl overflow-hidden bg-canvas-parchment border border-hairline">
              <img src={selected.img} alt={selected.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Owner:</span> <strong className="text-ink">{selected.owner}</strong></p>
              <p><span className="text-body-muted">City:</span> <strong className="text-ink">{selected.city}</strong></p>
              <p><span className="text-body-muted">Weekly Rate:</span> <strong className="text-ink">{selected.rate}</strong></p>
              <p><span className="text-body-muted">Status:</span> <strong className="text-ink">{selected.status}</strong></p>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => updateStatus(selected.id, "Suspended", selected.title)}>
                Suspend
              </Button>
              <Button onClick={() => updateStatus(selected.id, "Approved", selected.title)}>
                Approve
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add Vehicle">
        <form onSubmit={handleAdd} className="space-y-4">
          <Input label="Vehicle title" placeholder="e.g. 2023 Toyota Corolla Hybrid" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} required />
          <Input label="Owner name" placeholder="e.g. Alex Morgan" value={newOwner} onChange={(e) => setNewOwner(e.target.value)} required />
          <Input label="Weekly rate" value={newRate} onChange={(e) => setNewRate(e.target.value)} required />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button type="submit">Add to Fleet</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
