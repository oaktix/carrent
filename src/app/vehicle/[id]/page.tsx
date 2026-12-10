"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronRight, Star, ShieldCheck, CheckCircle2, MapPin } from "lucide-react";
import { PublicShell } from "@/components/navigation";
import { Button, Input, Modal } from "@/components/ui";
import { SpotlightCard, MagneticWrap } from "@/components/react-bits";
import { useGsapReveal } from "@/lib/animations";
import { getVehicleById } from "@/lib/vehicles";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function VehicleDetails() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "v1";
  const vehicle = getVehicleById(id);
  const { addApplication, driverPass } = useAppStore();

  const mainRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [applyOpen, setApplyOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [applied, setApplied] = useState(false);
  const [startDate, setStartDate] = useState("2026-12-14");
  const [rentalTerm, setRentalTerm] = useState("4 weeks");
  const [calcWeeks, setCalcWeeks] = useState(4);
  const [estGross, setEstGross] = useState(950);

  const depositNum = Number(vehicle.deposit.replace(/[^0-9]/g, "")) || 500;
  const totalRental = vehicle.weeklyPriceNum * calcWeeks;
  const estTakeHome = estGross - vehicle.weeklyPriceNum - vehicle.estimatedFuelWeekly;
  const zoneMatch = vehicle.licensingAuthority === driverPass.badgeAuthority;

  useGsapReveal(mainRef, ".reveal-block", [id]);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      addApplication({
        driverName: "Jane Smith",
        vehicleId: vehicle.id,
        vehicleTitle: `${vehicle.year} ${vehicle.title}`,
        weeklyRate: vehicle.price,
        startDate,
        term: rentalTerm,
        docsStatus: "3/4 uploaded",
      });
      setSubmitting(false);
      setApplied(true);
    }, 500);
  };

  return (
    <PublicShell>
      <div className="bg-bone text-ink py-8 lg:py-12">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <Link
            href="/browse"
            className="inline-flex items-center gap-1.5 text-caption text-body-muted hover:text-ink font-semibold mb-6 transition-colors"
          >
            <ChevronRight className="w-4 h-4 rotate-180" /> Back to vehicles
          </Link>

          <div ref={mainRef} className="grid lg:grid-cols-12 gap-8">
            {/* Main image + gallery + specs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="reveal-block space-y-3">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-hairline bg-surface-pearl">
                  <img
                    src={vehicle.gallery[selectedImage] ?? vehicle.image}
                    alt={vehicle.title}
                    className="w-full h-full object-cover"
                  />
                  {vehicle.gallery.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setSelectedImage((i) => (i + 1) % vehicle.gallery.length)}
                      className="absolute right-4 top-4 min-w-[40px] min-h-[40px] flex items-center justify-center bg-ink/70 text-white rounded-full hover:bg-ink transition-colors"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  )}
                  <span className="absolute bottom-4 left-4 px-3 py-1 rounded-pill bg-amber text-white font-semibold text-xs capitalize">
                    {vehicle.status}
                  </span>
                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2.5 overflow-x-auto pb-1">
                  {vehicle.gallery.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSelectedImage(i)}
                      className={cn(
                        "w-20 h-14 rounded-xl overflow-hidden border-2 transition-colors shrink-0 cursor-pointer",
                        selectedImage === i ? "border-amber" : "border-hairline hover:border-hairline-strong"
                      )}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Specifications */}
              <div className="reveal-block rounded-2xl border border-hairline bg-surface-pearl p-6">
                <h2 className="text-lead font-semibold text-ink mb-4">Vehicle specifications</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {Object.entries(vehicle.specs).map(([key, val]) => (
                    <div key={key} className="p-3 rounded-xl bg-bone border border-hairline">
                      <span className="block text-xs text-body-muted">{key}</span>
                      <span className="text-caption font-semibold text-ink">{val}</span>
                      <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>
                  ))}
                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Eligibility */}
              <div className="reveal-block rounded-2xl border border-hairline bg-surface-pearl p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-amber shrink-0 mt-0.5" />
                  <div>
                    <h2 className="text-body font-semibold text-ink mb-1">Driver eligibility &amp; checks</h2>
                    <p className="text-caption text-body-muted">{vehicle.eligibility}</p>
                    <p className="text-xs text-body-muted mt-2">
                      Vehicle availability and eligibility are subject to final verification and operator confirmation.
                    </p>
                    <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>
                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing & Booking Summary */}
            <div className="lg:col-span-5 space-y-6">
              <SpotlightCard className="reveal-block p-6 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-pill bg-canvas-parchment text-ink text-xs font-semibold">
                      {vehicle.managementMode}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <Star className="w-4 h-4 fill-amber text-amber" />
                      <span className="text-caption font-semibold text-ink">{vehicle.rating}</span>
                      <span className="text-caption text-body-muted">({vehicle.reviews})</span>
                      <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>
                    <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>
                  <h1 className="text-display-lg text-ink">
                    {vehicle.year} {vehicle.title}
                  </h1>
                  <p className="text-caption text-body-muted inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" /> {vehicle.location}, Scotland
                  </p>
                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-bone border border-hairline">
                    <span className="text-caption font-medium text-body-muted">Weekly rental rate</span>
                    <span className="text-display-md font-bold text-ink">{vehicle.price}</span>
                    <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-bone border border-hairline">
                    <span className="text-caption font-medium text-body-muted">Refundable security deposit</span>
                    <span className="text-lead font-semibold text-ink">{vehicle.deposit}</span>
                    <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>
                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="weeks-range" className="text-caption font-medium text-body-muted">
                        Estimate rental duration
                      </label>
                      <span className="text-caption font-bold text-ink">
                        {calcWeeks} {calcWeeks === 1 ? "week" : "weeks"}
                      </span>
                      <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>
                    <input
                      id="weeks-range"
                      type="range"
                      min={1}
                      max={12}
                      value={calcWeeks}
                      onChange={(e) => setCalcWeeks(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">Total rental ({calcWeeks}w) + deposit</span>
                      <span className="font-bold text-ink">
                        £{(totalRental + depositNum).toLocaleString("en-GB")}
                      </span>
                      <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>
                    <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>
                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-caption font-semibold text-ink mb-3">Included features</h3>
                  <div className="flex flex-wrap gap-2">
                    {vehicle.features.map((f) => (
                      <span
                        key={f}
                        className="px-3 py-1.5 rounded-lg bg-bone border border-hairline text-xs font-medium text-ink"
                      >
                        {f}
                      </span>
                    ))}
                    <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>
                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <MagneticWrap className="w-full">
                    <Button size="lg" className="w-full" onClick={() => setApplyOpen(true)}>
                      {driverPass.verified ? "1-Click Apply (Verified Driver Pass)" : "Apply to Rent"}
                    </Button>
                  </MagneticWrap>
                  <Link href="/contact" className="block">
                    <Button variant="ghost" className="w-full">
                      Ask a Question
                    </Button>
                  </Link>
                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-body-muted">Council Plate &amp; LEZ</span>
                      <span className="font-semibold text-ink">
                        {vehicle.licensingAuthority} Plate &bull; {vehicle.lezCompliant ? "LEZ Compliant" : "Standard"}
                      </span>
                    </div>
                    <p className={cn("text-xs font-medium", zoneMatch ? "text-egyptian" : "text-crimson")}>
                      {zoneMatch
                        ? `Matches your ${driverPass.badgeAuthority} Driver Pass badge.`
                        : `Requires a ${vehicle.licensingAuthority} PHV badge (your pass is ${driverPass.badgeAuthority}).`}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bone border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gross-range" className="text-caption font-medium text-body-muted">
                        Est. weekly rideshare gross
                      </label>
                      <span className="text-caption font-bold text-ink tabular-nums">£{estGross}</span>
                    </div>
                    <input
                      id="gross-range"
                      type="range"
                      min={500}
                      max={1600}
                      step={50}
                      value={estGross}
                      onChange={(e) => setEstGross(Number(e.target.value))}
                      className="w-full accent-amber cursor-pointer"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-hairline text-caption">
                      <span className="text-body-muted">
                        Est. net take-home (after rent &amp; ~£{vehicle.estimatedFuelWeekly} {vehicle.fuel === "Electric" ? "charging" : "fuel"})
                      </span>
                      <span className="font-bold text-egyptian tabular-nums">£{estTakeHome}/wk</span>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </div>

      <Modal
        open={applyOpen}
        onClose={() => {
          setApplyOpen(false);
          setApplied(false);
        }}
        title={applied ? "Application submitted" : `Apply for ${vehicle.year} ${vehicle.title}`}
      >
        {applied ? (
          <div className="text-center py-4 space-y-4">
            <div className="w-14 h-14 rounded-full bg-amber/20 text-ink flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7 text-amber" />
            </div>
            <p className="text-body text-ink font-semibold">
              Your rental request has been received.
            </p>
            <p className="text-caption text-body-muted">
              Complete your driver verification checklist so operations or the vehicle owner can approve your booking.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link href="/driver/verification" className="flex-1">
                <Button className="w-full">Complete Verification</Button>
              </Link>
              <Link href="/driver/applications" className="flex-1">
                <Button variant="ghost" className="w-full">
                  View Applications
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleApplySubmit} className="space-y-4">
            <div className="p-3.5 rounded-xl bg-bone border border-hairline flex items-center justify-between">
              <span className="text-caption font-medium text-ink">{vehicle.title}</span>
              <span className="text-caption font-bold text-ink">
                {vehicle.price} / wk &bull; {vehicle.deposit} deposit
              </span>
            </div>
            <Input
              label="Preferred start date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
            <div className="flex flex-col gap-1.5">
              <label className="text-caption font-semibold text-ink">Expected rental term</label>
              <select
                value={rentalTerm}
                onChange={(e) => setRentalTerm(e.target.value)}
                className="h-12 w-full rounded-lg border border-hairline-strong bg-surface-pearl px-4 text-body text-ink focus:outline-none focus:ring-2 focus:ring-amber"
              >
                <option value="1 week">1 week</option>
                <option value="4 weeks">4 weeks</option>
                <option value="12 weeks">12 weeks</option>
                <option value="Ongoing">Ongoing</option>
              </select>
            </div>
            <p className="text-xs text-body-muted">
              By submitting, you confirm that you hold a valid UK driving licence and understand availability is subject
              to final checks.
            </p>
            <Button type="submit" loading={submitting} className="w-full">
              Submit Rental Request
            </Button>
          </form>
        )}
      </Modal>
    </PublicShell>
  );
}
