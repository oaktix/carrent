"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useGsapReveal } from "@/lib/animations";
import { Button, Input, Modal } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const INITIAL_VEHICLES = [
  { id: "v1", title: "Toyota Prius Hybrid", year: 2022, status: "published", rate: "£280/wk", location: "Glasgow", img: "/images/vehicles/prius.jpg" },
  { id: "v2", title: "Ford Focus", year: 2021, status: "pending", rate: "£220/wk", location: "Edinburgh", img: "/images/vehicles/focus.jpg" },
  { id: "v3", title: "Tesla Model 3", year: 2023, status: "paused", rate: "£350/wk", location: "Aberdeen", img: "/images/vehicles/model3.jpg" },
];

const STATUS_BADGE: Record<string, string> = {
  published: "bg-amber text-white",
  pending: "bg-amber/15 text-ink",
  paused: "bg-crimson/10 text-crimson",
};

export default function OwnerMyVehicles() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);
  const [editing, setEditing] = useState<(typeof INITIAL_VEHICLES)[number] | null>(null);
  const [editRate, setEditRate] = useState("");
  const [editLocation, setEditLocation] = useState("");

  useGsapReveal(contentRef, ":scope > *", []);

  const handleToggleStatus = (id: string) => {
    setVehicles((prev) =>
      prev.map((v) => {
        if (v.id !== id) return v;
        const next = v.status === "published" ? "paused" : "published";
        notify(`${v.title} set to ${next}`);
        return { ...v, status: next };
      })
    );
  };

  const openEdit = (v: (typeof INITIAL_VEHICLES)[number]) => {
    setEditing(v);
    setEditRate(v.rate);
    setEditLocation(v.location);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setVehicles((prev) =>
      prev.map((v) => (v.id === editing.id ? { ...v, rate: editRate, location: editLocation } : v))
    );
    notify(`Updated ${editing.title}`);
    setEditing(null);
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">My vehicles</h2>
        <Link href="/owner/add-vehicle">
          <Button>Add vehicle</Button>
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles.map((v) => (
          <div key={v.id} className="rounded-2xl border border-hairline bg-surface-pearl p-5 hover:border-amber transition-colors">
            <div className="h-36 rounded-xl bg-canvas-parchment mb-4 overflow-hidden">
              <img src={v.img} alt={v.title} className="w-full h-full object-cover" />
            </div>
            <h4 className="text-body font-semibold text-ink">{v.year} {v.title}</h4>
            <p className="text-caption text-body-muted mb-3">{v.location}</p>
            <div className="flex items-center justify-between mb-4">
              <span className="text-caption font-semibold text-ink">{v.rate}</span>
              <span className={`px-2.5 py-0.5 rounded-pill text-[11px] font-semibold capitalize ${STATUS_BADGE[v.status]}`}>
                {v.status}
              </span>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="flex-1" onClick={() => openEdit(v)}>
                Edit
              </Button>
              <Link href={`/vehicle/${v.id}`} className="flex-1">
                <Button size="sm" className="w-full">
                  Listing <ChevronRight className="w-3 h-3 ml-1" />
                </Button>
              </Link>
            </div>
            <Button variant="ghost" size="sm" className="w-full mt-2.5 text-xs" onClick={() => handleToggleStatus(v.id)}>
              {v.status === "published" ? "Pause listing" : "Publish listing"}
            </Button>
          </div>
        ))}
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing ? `Edit ${editing.title}` : "Edit Vehicle"}>
        <form onSubmit={saveEdit} className="space-y-4">
          <Input label="Weekly rate" value={editRate} onChange={(e) => setEditRate(e.target.value)} required />
          <Input label="Location" value={editLocation} onChange={(e) => setEditLocation(e.target.value)} required />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
            <Button type="submit">Save changes</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
