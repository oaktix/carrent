"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { Car, ChevronRight } from "lucide-react";

const VEHICLES = [
  { id: "1", title: "Toyota Prius Hybrid", year: 2022, status: "published", rate: "£280/wk", location: "Glasgow" },
  { id: "2", title: "Ford Focus", year: 2021, status: "pending", rate: "£220/wk", location: "Edinburgh" },
  { id: "3", title: "Tesla Model 3", year: 2023, status: "paused", rate: "£350/wk", location: "Aberdeen" },
];

export default function OwnerMyVehicles() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
          <div ref={contentRef} className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-display-lg font-semibold tracking-tight text-ink">My vehicles</h2>
          <Button>Add vehicle</Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VEHICLES.map((v) => (
            <VehicleCard key={v.id} {...v} />
          ))}
        </div>
      </div>
  );
}

function VehicleCard({ id, title, year, status, rate, location }: { id: string; title: string; year: number; status: string; rate: string; location: string }) {
  const statusColor = status === "published" ? "bg-amber/15 text-ink" : status === "pending" ? "bg-crimson/10 text-crimson" : "bg-crimson/10 text-crimson";
  return (
    <div className="rounded-2xl border border-hairline bg-surface-pearl p-5 hover:border-amber transition-colors">
      <div className="h-32 rounded-xl bg-surface-tile-1 mb-4 flex items-center justify-center">
        <Car className="w-10 h-10 text-amber" />
      </div>
      <h4 className="text-body font-semibold text-ink">{year} {title}</h4>
      <p className="text-caption text-body-muted mb-3">{location}</p>
      <div className="flex items-center justify-between mb-3">
        <span className="text-caption font-semibold text-ink">{rate}</span>
        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${statusColor}`}>
          {status}
        </span>
      </div>
      <div className="flex gap-2">
        <Button variant="ghost" size="sm" className="flex-1">Edit</Button>
        <Button size="sm" className="flex-1">Details <ChevronRight className="w-3 h-3 ml-1" /></Button>
      </div>
    </div>
  );
}

