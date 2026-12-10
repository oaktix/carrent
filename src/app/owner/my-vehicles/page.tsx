"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { Car, ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const VEHICLES = [
  { id: "1", title: "Toyota Prius Hybrid", year: 2022, status: "published", rate: "£280/wk", location: "Glasgow" },
  { id: "2", title: "Ford Focus", year: 2021, status: "pending", rate: "£220/wk", location: "Edinburgh" },
  { id: "3", title: "Tesla Model 3", year: 2023, status: "paused", rate: "£350/wk", location: "Aberdeen" },
];

const STATUS_BADGE: Record<string, string> = {
  published: "bg-amber/15 text-ink",
  pending: "bg-crimson/10 text-crimson",
  paused: "bg-crimson/10 text-crimson",
};

export default function OwnerMyVehicles() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleAddVehicle = () => {
    router.push("/owner/add-vehicle");
    notify("Opening add vehicle form", "info");
  };

  const handleEdit = (id: string) => {
    router.push(`/owner/my-vehicles/${id}/edit`);
    notify(`Editing vehicle ${id}`, "info");
  };

  const handleDetails = (id: string) => {
    router.push(`/owner/my-vehicles/${id}`);
    notify(`Viewing vehicle ${id} details`, "info");
  };

  const handleToggleStatus = (id: string, current: string) => {
    const next = current === "published" ? "paused" : "published";
    notify(`Vehicle ${id} set to ${next}`, "success");
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">My vehicles</h2>
        <Button onClick={handleAddVehicle}>Add vehicle</Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {VEHICLES.map((v) => (
          <div key={v.id} className="rounded-2xl border border-hairline bg-surface-pearl p-5 hover:border-amber transition-colors">
            <div className="h-32 rounded-xl bg-surface-tile-1 mb-4 flex items-center justify-center">
              <Car className="w-10 h-10 text-amber" />
            </div>
            <h4 className="text-body font-semibold text-ink">{v.year} {v.title}</h4>
            <p className="text-caption text-body-muted mb-3">{v.location}</p>
            <div className="flex items-center justify-between mb-3">
              <span className="text-caption font-semibold text-ink">{v.rate}</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${STATUS_BADGE[v.status]}`}>
                {v.status}
              </span>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="flex-1" onClick={() => handleEdit(v.id)}>
                Edit
              </Button>
              <Button size="sm" className="flex-1" onClick={() => handleDetails(v.id)}>
                Details <ChevronRight className="w-3 h-3 ml-1" />
              </Button>
            </div>
            <Button variant="ghost" size="sm" className="w-full mt-3 text-xs" onClick={() => handleToggleStatus(v.id, v.status)}>
              {v.status === "published" ? "Pause" : "Publish"}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
