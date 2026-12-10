"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Car } from "lucide-react";

const RENTALS = [
  { driver: "Jane Smith", vehicle: "Toyota Prius Hybrid", status: "active", amount: "£280/wk" },
  { driver: "Mike Ross", vehicle: "Ford Focus", status: "upcoming", amount: "£220/wk" },
];

const STATUS_BADGE: Record<string, string> = {
  active: "bg-amber/15 text-ink",
  upcoming: "bg-surface-pearl border border-hairline text-ink",
  completed: "bg-emerald-500/15 text-emerald-800",
};

export default function OwnerRentals() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
    <div ref={contentRef} className="space-y-8">
      <h2 className="text-display-lg font-semibold tracking-tight text-ink">Rentals</h2>
      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Active rentals</h3>
        <div className="space-y-4">
          {RENTALS.map((r) => (
            <div key={r.driver} className="flex items-center justify-between p-4 rounded-xl border border-hairline">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface-tile-1 flex items-center justify-center">
                  <Car className="w-5 h-5 text-amber" />
                </div>
                <div>
                  <span className="text-body font-semibold text-ink">{r.driver}</span>
                  <p className="text-caption text-body-muted">{r.vehicle}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-body font-semibold text-amber block">{r.amount}</span>
                <span className={`text-[11px] font-semibold ${STATUS_BADGE[r.status]}`}>
                  {r.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
