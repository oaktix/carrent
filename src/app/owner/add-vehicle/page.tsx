"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@/components/ui";
import { Car, ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

export default function OwnerAddVehicle() {
  const router = useRouter();
  const { notify } = useAppStore();
  const [submitting, setSubmitting] = useState(false);
  const [mode, setMode] = useState("self_managed");
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      notify("Vehicle submitted for review", "success");
      router.push("/owner/my-vehicles");
    }, 800);
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-2xl">
      <h2 className="text-display-lg font-semibold tracking-tight text-ink">Add vehicle</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <h3 className="text-body font-semibold text-ink mb-4">Vehicle details</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Input label="Make" placeholder="Toyota" defaultValue="Toyota" />
            <Input label="Model" placeholder="Prius" defaultValue="Prius" />
            <Input label="Year" type="number" defaultValue="2022" />
            <Input label="Registration" placeholder="AB12 CDE" defaultValue="SG22 KLM" />
          </div>
          <Input label="Mileage" type="number" placeholder="e.g. 12000" defaultValue="12000" />
          <Input label="Colour" placeholder="White" defaultValue="White" />
        </div>

        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <h3 className="text-body font-semibold text-ink mb-4">Pricing & terms</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Input label="Weekly rate (£)" type="number" defaultValue="280" />
            <Input label="Security deposit (£)" type="number" defaultValue="500" />
            <Input label="Minimum term (weeks)" type="number" defaultValue="4" />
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
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <label
                key={i}
                className="aspect-square border-2 border-dashed border-hairline rounded-xl bg-bone flex flex-col items-center justify-center p-2 text-center hover:border-amber transition-colors cursor-pointer"
              >
                <Car className="w-6 h-6 text-body-muted mb-1" />
                <span className="text-[11px] text-body-muted">Photo {i}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const name = e.target.files?.[0]?.name;
                    if (name) notify(`Selected ${name}`);
                  }}
                />
              </label>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <h3 className="text-body font-semibold text-ink mb-4">Operating mode</h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="mode"
                checked={mode === "self_managed"}
                onChange={() => setMode("self_managed")}
                className="rounded border-hairline text-amber focus:ring-amber"
              />
              <span className="text-body text-ink">Self-managed</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="mode"
                checked={mode === "managed_fleet"}
                onChange={() => setMode("managed_fleet")}
                className="rounded border-hairline text-amber focus:ring-amber"
              />
              <span className="text-body text-ink">Managed fleet</span>
            </label>
          </div>
        </div>

        <Button type="submit" loading={submitting} className="w-full">
          Submit for review <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </form>
    </div>
  );
}

