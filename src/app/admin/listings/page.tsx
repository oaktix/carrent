"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { useAppStore } from "@/lib/store";

const INITIAL_LISTINGS = [
  { id: "l1", title: "2022 Toyota Prius Hybrid", city: "Glasgow", rate: "£280/wk", visibility: "Published", img: "/images/vehicles/prius.jpg" },
  { id: "l2", title: "2021 Ford Focus", city: "Edinburgh", rate: "£220/wk", visibility: "Pending Review", img: "/images/vehicles/focus.jpg" },
  { id: "l3", title: "2023 Tesla Model 3", city: "Aberdeen", rate: "£350/wk", visibility: "Published", img: "/images/vehicles/model3.jpg" },
];

export default function AdminListings() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [selected, setSelected] = useState<(typeof INITIAL_LISTINGS)[number] | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const setVisibility = (id: string, visibility: string, title: string) => {
    setListings((prev) => prev.map((l) => (l.id === id ? { ...l, visibility } : l)));
    setSelected(null);
    notify(`${title} set to ${visibility}`);
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Listings</h2>
        <p className="text-caption text-body-muted">Control marketplace publication and suspension.</p>
      </div>

      <div className="space-y-4">
        {listings.map((l) => (
          <div key={l.id} className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-body font-semibold text-ink">{l.title}</h3>
              <p className="text-caption text-body-muted">{l.city} &bull; {l.rate}</p>
            </div>
            <div className="flex items-center gap-2.5">
              <span className={`px-2.5 py-1 rounded-pill text-xs font-semibold ${l.visibility === "Published" ? "bg-amber text-white" : l.visibility === "Suspended" ? "bg-crimson/10 text-crimson" : "bg-amber/15 text-ink"}`}>
                {l.visibility}
              </span>
              <Button variant="ghost" size="sm" onClick={() => setSelected(l)}>
                Review
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? selected.title : "Listing"}>
        {selected && (
          <div className="space-y-4">
            <div className="h-44 rounded-xl overflow-hidden bg-canvas-parchment border border-hairline">
              <img src={selected.img} alt={selected.title} className="w-full h-full object-cover" />
            </div>
            <p className="text-caption text-body-muted">{selected.city} &bull; {selected.rate} &bull; Current: <strong className="text-ink">{selected.visibility}</strong></p>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setVisibility(selected.id, "Suspended", selected.title)}>Suspend</Button>
              <Button onClick={() => setVisibility(selected.id, "Published", selected.title)}>Publish</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
