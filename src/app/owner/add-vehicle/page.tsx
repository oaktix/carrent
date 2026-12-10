"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button, Input, SkeletonCard } from "@/components/ui";
import { Car, ChevronRight } from "lucide-react";

export default function OwnerAddVehicle() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
          <div ref={contentRef} className="space-y-8 max-w-2xl">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Add vehicle</h2>

        <form className="space-y-6">
          <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
            <h3 className="text-body font-semibold text-ink mb-4">Vehicle details</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <Input label="Make" placeholder="Toyota" />
              <Input label="Model" placeholder="Prius" />
              <Input label="Year" type="number" />
              <Input label="Registration" placeholder="AB12 CDE" />
            </div>
            <Input label="Mileage" type="number" placeholder="e.g. 12000" />
            <Input label="Colour" placeholder="White" />
          </div>

          <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
            <h3 className="text-body font-semibold text-ink mb-4">Pricing & terms</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <Input label="Weekly rate (£)" type="number" />
              <Input label="Security deposit (£)" type="number" />
              <Input label="Minimum term (weeks)" type="number" />
              <select className="h-12 w-full rounded-lg border border-hairline bg-bone text-ink px-4 focus:outline-none focus:ring-2 focus:ring-amber">
                <option>Petrol</option>
                <option>Diesel</option>
                <option>Electric</option>
                <option>Hybrid</option>
              </select>
              <select className="h-12 w-full rounded-lg border border-hairline bg-bone text-ink px-4 focus:outline-none focus:ring-2 focus:ring-amber">
                <option>Manual</option>
                <option>Automatic</option>
              </select>
              <select className="h-12 w-full rounded-lg border border-hairline bg-bone text-ink px-4 focus:outline-none focus:ring-2 focus:ring-amber">
                <option>4 seats</option>
                <option>5 seats</option>
                <option>7 seats</option>
              </select>
            </div>
          </div>

          <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
            <h3 className="text-body font-semibold text-ink mb-4">Photos & documents</h3>
            <p className="text-caption text-body-muted mb-4">Upload at least 3 vehicle photos.</p>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square border-2 border-dashed border-hairline rounded-xl bg-bone flex items-center justify-center hover:border-amber transition-colors">
                  <Car className="w-6 h-6 text-body-muted" />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
            <h3 className="text-body font-semibold text-ink mb-4">Operating mode</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="radio" name="mode" defaultChecked className="rounded border-hairline text-amber focus:ring-amber" />
                <span className="text-body text-ink">Self-managed</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="radio" name="mode" className="rounded border-hairline text-amber focus:ring-amber" />
                <span className="text-body text-ink">Managed fleet</span>
              </label>
            </div>
          </div>

          <Button type="submit" className="w-full">Submit for review <ChevronRight className="w-4 h-4 ml-2" /></Button>
        </form>
      </div>
  );
}

