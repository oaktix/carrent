"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { BentoKpiCard } from "@/components/dashboard-widgets";
import { SpotlightCard, ShimmerBadge } from "@/components/react-bits";
import { Button } from "@/components/ui";
import { useGsapReveal } from "@/lib/animations";
import { useAppStore } from "@/lib/store";
import { Calendar, Shield, Car, Wrench, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function OperationsDashboard() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<"applications" | "handovers">("applications");
  const { applications, updateApplicationStatus, notify } = useAppStore();

  useGsapReveal(contentRef, ":scope > *", []);

  const handleHandoverSchedule = () => notify("Opening handover schedule", "info");

  return (
    <div ref={contentRef} className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <h1 className="text-display-lg font-semibold tracking-tight text-ink">Operations Command</h1>
            <ShimmerBadge text="Managed Fleet Live" />
          </div>
          <p className="text-caption text-body-muted">
            Coordinate driver verification, vehicle handovers, inspections, and open maintenance jobs.
          </p>
        </div>
        <Button onClick={handleHandoverSchedule} size="sm">Handover Schedule</Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <BentoKpiCard
          label="Awaiting Review"
          value={applications.filter((q) => q.status === "pending").length}
          sub="Driver applications"
          badge="Action needed"
          badgeTone="amber"
          icon={<Shield className="w-4 h-4" />}
        />
        <BentoKpiCard
          label="Upcoming Handovers"
          value={6}
          sub="Next 48 hours"
          badge="Scheduled"
          badgeTone="neutral"
          icon={<Calendar className="w-4 h-4" />}
        />
        <BentoKpiCard
          label="Active Rentals"
          value={12}
          sub="Managed-fleet vehicles"
          badge="On road"
          badgeTone="green"
          icon={<Car className="w-4 h-4" />}
        />
        <BentoKpiCard
          label="Open Maintenance"
          value={3}
          sub="Assigned to partners"
          badge="1 urgent"
          badgeTone="crimson"
          icon={<Wrench className="w-4 h-4" />}
        />
      </div>

      <SpotlightCard className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h2 className="text-lead font-semibold text-ink">Operations Queue</h2>
          <div className="flex items-center gap-1.5 bg-bone p-1 rounded-pill border border-hairline">
            {(["applications", "handovers"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={cn(
                  "px-3.5 py-1.5 rounded-pill text-xs font-semibold capitalize transition-colors cursor-pointer",
                  tab === t ? "bg-amber text-white" : "text-body-muted hover:text-white"
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {tab === "applications" ? (
          <div className="space-y-3">
            {applications.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-hairline bg-bone"
              >
                <div>
                  <p className="text-body font-semibold text-ink">{item.driverName}</p>
                  <p className="text-caption text-body-muted">
                    {item.vehicleTitle} &bull; {item.docsStatus} &bull; {item.term}
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  {item.status === "approved" ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-amber/20 text-ink text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber" /> Approved
                    </span>
                  ) : (
                    <>
                      <Button
                        size="sm"
                        onClick={() => {
                          updateApplicationStatus(item.id, "approved");
                          notify(`Application for ${item.vehicleTitle} approved`, "success");
                        }}
                      >
                        Approve
                      </Button>
                      <Link href="/operations/driver-verification">
                        <Button variant="ghost" size="sm" onClick={() => notify("Inspecting documents", "info")}>
                          Inspect Docs
                        </Button>
                      </Link>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {[
              { vehicle: "2022 Toyota Prius Hybrid", time: "Today • 2:00 PM", city: "Glasgow Depot" },
              { vehicle: "2023 Tesla Model 3", time: "Tomorrow • 10:00 AM", city: "Aberdeen Hub" },
              { vehicle: "2021 Volkswagen Transporter", time: "Mar 16 • 11:30 AM", city: "Dundee" },
            ].map((h, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 p-4 rounded-xl border border-hairline bg-bone"
              >
                <div>
                  <p className="text-body font-semibold text-ink">{h.vehicle}</p>
                  <p className="text-caption text-body-muted">
                    {h.time} &bull; {h.city}
                  </p>
                </div>
                <Link href="/operations/inspections">
                  <Button variant="ghost" size="sm" onClick={() => notify("Starting inspection", "info")}>
                    Start Inspection
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        )}
      </SpotlightCard>
    </div>
  );
}
