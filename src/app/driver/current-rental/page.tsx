"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button, EmptyState } from "@/components/ui";
import { Car, CreditCard, MapPin, ChevronRight, Calendar } from "lucide-react";

export default function DriverCurrentRental() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
          <div ref={contentRef} className="space-y-8">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Current rental</h2>

        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-body font-semibold text-ink">Toyota Prius Hybrid</h3>
              <p className="text-caption text-body-muted">Glasgow, Scotland &bull; Active</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber/15 text-ink font-semibold text-xs">
              Active
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <RentalStat label="Start date" value="Mar 1, 2024" icon={<Calendar className="w-4 h-4" />} />
            <RentalStat label="End date" value="Ongoing" icon={<ClockIcon className="w-4 h-4" />} />
            <RentalStat label="Weekly rate" value="£280" icon={<CreditCard className="w-4 h-4" />} />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl border border-hairline">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-body-muted" />
                <span className="text-body text-ink">Vehicle location</span>
              </div>
              <span className="text-caption font-semibold text-ink">Glasgow</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl border border-hairline">
              <div className="flex items-center gap-3">
                <Car className="w-4 h-4 text-body-muted" />
                <span className="text-body text-ink">Mileage</span>
              </div>
              <span className="text-caption font-semibold text-ink">12,450 miles</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <h3 className="text-body font-semibold text-ink mb-4">Actions</h3>
          <div className="space-y-3">
            <Button className="w-full">
              Make payment <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
            <Button variant="ghost" className="w-full">
              View agreement <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
            <Button variant="ghost" className="w-full">
              Request support <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
  );
}

function RentalStat({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="p-4 rounded-xl border border-hairline bg-surface-pearl">
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <span className="text-[11px] text-body-muted uppercase tracking-wider">{label}</span>
      </div>
      <span className="text-body font-semibold text-ink">{value}</span>
    </div>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

