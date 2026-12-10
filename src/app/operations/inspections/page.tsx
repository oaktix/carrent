"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { useAppStore } from "@/lib/store";
import { SpotlightCard } from "@/components/react-bits";
import { Button, Input, Textarea } from "@/components/ui";
import { CheckCircle2, Camera, Car } from "lucide-react";
import { cn } from "@/lib/utils";

const CHECKLIST_ITEMS = [
  "Exterior bodywork & panels",
  "Windscreen, mirrors & lights",
  "Tyres & tread depth",
  "Interior cleanliness & seats",
  "Spare wheel / inflation kit",
  "PHV signage & documents",
];

export default function OperationsInspections() {
  const contentRef = useRef<HTMLDivElement>(null);
  const { notify } = useAppStore();
  const [inspectionType, setInspectionType] = useState<"Handover" | "Return">("Handover");
  const [vehicle, setVehicle] = useState("2022 Toyota Prius Hybrid (SG22 KLM)");
  const [mileage, setMileage] = useState("12,480");
  const [fuelLevel, setFuelLevel] = useState("Full (100%)");
  const [checked, setChecked] = useState<string[]>(["Exterior bodywork & panels", "Windscreen, mirrors & lights"]);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useGsapReveal(contentRef, ":scope > *", []);

  const toggleCheck = (item: string) => {
    setChecked((prev) => (prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      notify(`${inspectionType} inspection recorded for ${vehicle}`);
    }, 500);
  };

  return (
    <div ref={contentRef} className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-display-lg font-semibold tracking-tight text-ink">Digital Inspections</h1>
          <p className="text-caption text-body-muted">
            Record handover and return vehicle condition, mileage, fuel level, and photo evidence.
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-surface-pearl p-1 rounded-pill border border-hairline">
          {(["Handover", "Return"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setInspectionType(mode)}
              className={cn(
                "px-4 py-1.5 rounded-pill text-xs font-semibold transition-colors cursor-pointer",
                inspectionType === mode ? "bg-amber text-white" : "text-body-muted hover:text-white"
              )}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <SpotlightCard className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label htmlFor="insp-vehicle" className="text-caption font-semibold text-ink">
                Vehicle
              </label>
              <div className="relative">
                <Car className="w-4 h-4 text-body-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  id="insp-vehicle"
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  className="h-12 w-full rounded-lg border border-hairline-strong bg-bone text-ink pl-10 pr-4 text-body focus:outline-none focus:ring-2 focus:ring-amber"
                >
                  <option>2022 Toyota Prius Hybrid (SG22 KLM)</option>
                  <option>2023 Tesla Model 3 (AB23 EVX)</option>
                  <option>2021 Volkswagen Transporter (DD21 VAN)</option>
                </select>
              </div>
            </div>

            <Input
              label="Odometer reading (miles)"
              value={mileage}
              onChange={(e) => setMileage(e.target.value)}
              required
            />

            <div className="flex flex-col gap-1.5">
              <label htmlFor="fuel-level" className="text-caption font-semibold text-ink">
                Fuel / Charge level
              </label>
              <select
                id="fuel-level"
                value={fuelLevel}
                onChange={(e) => setFuelLevel(e.target.value)}
                className="h-12 w-full rounded-lg border border-hairline-strong bg-bone text-ink px-4 text-body focus:outline-none focus:ring-2 focus:ring-amber"
              >
                <option>Full (100%)</option>
                <option>Three-quarters (75%)</option>
                <option>Half (50%)</option>
                <option>Quarter (25%)</option>
              </select>
            </div>
          </div>

          <div>
            <span className="block text-caption font-semibold text-ink mb-3">
              Condition Checklist ({checked.length}/{CHECKLIST_ITEMS.length})
            </span>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {CHECKLIST_ITEMS.map((item) => {
                const isChecked = checked.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleCheck(item)}
                    className={cn(
                      "flex items-center gap-3 p-3.5 rounded-xl border text-left transition-colors cursor-pointer",
                      isChecked
                        ? "border-amber bg-amber/15 text-ink font-semibold"
                        : "border-hairline bg-bone text-body-muted hover:text-ink"
                    )}
                  >
                    <CheckCircle2 className={cn("w-4 h-4 shrink-0", isChecked ? "text-amber" : "text-body-muted")} />
                    <span className="text-caption">{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <span className="block text-caption font-semibold text-ink">
              Guided 6-Angle Inspection Photos (Cloudinary)
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {["Front", "Rear", "Left Side", "Right Side", "Odometer", "Interior"].map((angle) => (
                <label
                  key={angle}
                  className="border-2 border-dashed border-hairline-strong bg-bone rounded-xl p-4 text-center hover:border-amber transition-colors cursor-pointer"
                >
                  <Camera className="w-5 h-5 mx-auto mb-1.5 text-body-muted" />
                  <p className="text-xs font-semibold text-ink">{angle}</p>
                  <p className="text-[11px] text-body-muted">Tap to capture</p>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0]?.name;
                      if (f) notify(`${angle} photo attached (${f})`);
                    }}
                  />
                </label>
              ))}
            </div>
          </div>

          <Textarea
            label="Condition & damage notes"
            placeholder="Record any scuffs, tyre wear, or handover remarks…"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <Button type="submit" loading={submitting} className="w-full sm:w-auto">
            Save {inspectionType} Inspection
          </Button>
        </form>
      </SpotlightCard>
    </div>
  );
}
