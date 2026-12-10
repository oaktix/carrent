"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { BentoKpiCard, InteractiveBarChart, ProgressRing } from "@/components/dashboard-widgets";
import { SpotlightCard, MagneticWrap } from "@/components/react-bits";
import { Button } from "@/components/ui";
import { useGsapReveal } from "@/lib/animations";
import { useAppStore } from "@/lib/store";
import { Car, CreditCard, Calendar, Briefcase, ChevronRight, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const REVENUE_DATA = [
  { label: "Jun", value: 1680 },
  { label: "Jul", value: 1920 },
  { label: "Aug", value: 2100 },
  { label: "Sep", value: 1960 },
  { label: "Oct", value: 2240 },
  { label: "Nov", value: 2320 },
  { label: "Dec", value: 2400 },
];

const INITIAL_FLEET = [
  { id: "v1", title: "2022 Toyota Prius Hybrid", city: "Glasgow", rate: "£280/wk", mode: "Managed Fleet", active: true, img: "/images/vehicles/prius.jpg" },
  { id: "v3", title: "2023 Tesla Model 3", city: "Aberdeen", rate: "£350/wk", mode: "Managed Fleet", active: true, img: "/images/vehicles/model3.jpg" },
  { id: "v6", title: "2022 BMW 3 Series", city: "Glasgow", rate: "£320/wk", mode: "Self-Managed", active: false, img: "/images/vehicles/bmw3.jpg" },
];

export default function OwnerDashboard() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [fleet, setFleet] = useState(INITIAL_FLEET);
  const { notify, ownerRepairCap } = useAppStore();

  useGsapReveal(contentRef, ":scope > *", []);

  const toggleStatus = (id: string) => {
    setFleet((prev) =>
      prev.map((v) => {
        if (v.id !== id) return v;
        const nextActive = !v.active;
        notify(`${v.title} marked as ${nextActive ? "Active Rental" : "Available"}`);
        return { ...v, active: nextActive };
      })
    );
  };

  return (
          <div ref={contentRef} className="space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-display-lg font-semibold tracking-tight text-ink">Owner Overview</h1>
            <p className="text-caption text-body-muted">
              Monitor fleet utilisation, weekly rental payouts, and management mode performance.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <Link href="/owner/applications">
              <Button variant="ghost" size="sm">Applications (2)</Button>
            </Link>
            <MagneticWrap>
              <Link href="/owner/add-vehicle">
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-1" /> Add Vehicle
                </Button>
              </Link>
            </MagneticWrap>
          </div>
        </div>

        {/* Bento KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <BentoKpiCard
            label="Fleet Size"
            value={fleet.length}
            sub={`${fleet.filter((v) => v.active).length} currently rented`}
            badge="Active"
            badgeTone="green"
            icon={<Car className="w-4 h-4" />}
          />
          <BentoKpiCard
            label="Monthly Income"
            value={2400}
            prefix="£"
            sub="Gross rental earnings"
            badge="+14% MoM"
            badgeTone="amber"
            icon={<CreditCard className="w-4 h-4" />}
          />
          <BentoKpiCard
            label="Pending Payout"
            value={600}
            prefix="£"
            sub="Next Stripe transfer Fri"
            badge="Processing"
            badgeTone="neutral"
            icon={<Briefcase className="w-4 h-4" />}
          />
          <BentoKpiCard
            label="Active Rentals"
            value={2}
            sub="100% payment compliance"
            badge="On schedule"
            badgeTone="green"
            icon={<Calendar className="w-4 h-4" />}
          />
        </div>

        {/* Revenue Chart + Utilisation Bento */}
        <div className="grid lg:grid-cols-12 gap-6">
          <SpotlightCard className="lg:col-span-8 p-6">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h2 className="text-lead font-semibold text-ink">Monthly Fleet Revenue</h2>
                <p className="text-caption text-body-muted">Hover any bar to inspect monthly earnings</p>
              </div>
              <Link href="/owner/income" className="text-caption font-semibold text-ink hover:text-amber transition-colors">
                Full ledger &rarr;
              </Link>
            </div>
            <InteractiveBarChart data={REVENUE_DATA} />
          </SpotlightCard>

          <div className="lg:col-span-4 space-y-6">
            <SpotlightCard className="p-6">
              <h2 className="text-body font-semibold text-ink mb-4">Fleet Utilisation &amp; Yield</h2>
              <ProgressRing
                percent={84}
                label="26 days earning • 5 days idle"
                sublabel={`Auto-approve repair cap: £${ownerRepairCap} (minimises downtime)`}
              />
            </SpotlightCard>

            <SpotlightCard className="p-6 space-y-2.5">
              <h2 className="text-body font-semibold text-ink mb-2">Quick Actions</h2>
              <Link href="/owner/availability" className="block">
                <Button variant="ghost" className="w-full justify-between">
                  Manage availability <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/owner/compliance" className="block">
                <Button variant="ghost" className="w-full justify-between">
                  Compliance &amp; MOTs <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/owner/income" className="block">
                <Button variant="ghost" className="w-full justify-between">
                  Payout statements <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </SpotlightCard>
          </div>
        </div>

        {/* Fleet List with Interactive Status Toggle */}
        <SpotlightCard className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lead font-semibold text-ink">Your Vehicles</h2>
            <Link href="/owner/my-vehicles" className="text-caption font-semibold text-ink hover:text-amber transition-colors">
              View all &rarr;
            </Link>
          </div>
          <div className="space-y-3">
            {fleet.map((v) => (
              <div
                key={v.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-hairline bg-bone hover:border-hairline-strong transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-12 rounded-lg overflow-hidden bg-canvas-parchment shrink-0">
                    <img src={v.img} alt={v.title} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="text-body font-semibold text-ink">{v.title}</h3>
                    <p className="text-caption text-body-muted">
                      {v.city} &bull; {v.mode} &bull; <span className="font-semibold text-ink">{v.rate}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleStatus(v.id)}
                    className={cn(
                      "px-3 py-1.5 rounded-pill text-xs font-semibold transition-colors cursor-pointer",
                      v.active
                        ? "bg-amber text-white"
                        : "bg-surface-pearl border border-hairline text-body-muted hover:text-ink"
                    )}
                  >
                    {v.active ? "Active Rental" : "Available"}
                  </button>
                  <Link href="/owner/my-vehicles">
                    <Button variant="ghost" size="sm">Manage</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </div>
  );
}
