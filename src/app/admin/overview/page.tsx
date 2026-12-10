"use client";

import { useRef } from "react";
import Link from "next/link";
import { BentoKpiCard, InteractiveBarChart, ProgressRing } from "@/components/dashboard-widgets";
import { SpotlightCard, MagneticWrap } from "@/components/react-bits";
import { Button } from "@/components/ui";
import { useGsapReveal } from "@/lib/animations";
import { Users, Shield, Car, CreditCard, ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const GMV_DATA = [
  { label: "W1", value: 3800 },
  { label: "W2", value: 4200 },
  { label: "W3", value: 4050 },
  { label: "W4", value: 4520 },
  { label: "W5", value: 4680 },
  { label: "W6", value: 4800 },
];

export default function AdminDashboard() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleAuditLogs = () => notify("Opening audit logs", "info");
  const handleExportReports = () => notify("Exporting platform reports", "success");

  return (
    <div ref={contentRef} className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-display-lg font-semibold tracking-tight text-ink">Admin Overview</h1>
          <p className="text-caption text-body-muted">
            Platform-wide governance, Stripe payment oversight, fee configuration, and audit compliance.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Button onClick={handleAuditLogs} variant="ghost" size="sm">Audit Logs</Button>
          <MagneticWrap>
            <Button onClick={handleExportReports} size="sm">Export Reports</Button>
          </MagneticWrap>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <BentoKpiCard
          label="Total Users"
          value={1240}
          sub="Drivers, owners & staff"
          badge="+8.4%"
          badgeTone="green"
          icon={<Users className="w-4 h-4" />}
        />
        <BentoKpiCard
          label="Active Vehicles"
          value={340}
          sub="Approved listings"
          badge="96% compliant"
          badgeTone="green"
          icon={<Car className="w-4 h-4" />}
        />
        <BentoKpiCard
          label="Pending Reviews"
          value={12}
          sub="Applications & listings"
          badge="SLA < 24h"
          badgeTone="amber"
          icon={<Shield className="w-4 h-4" />}
        />
        <BentoKpiCard
          label="Weekly Volume"
          value={4800}
          prefix="£"
          sub="Platform Stripe GMV"
          badge="Healthy"
          badgeTone="green"
          icon={<CreditCard className="w-4 h-4" />}
        />
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <SpotlightCard className="lg:col-span-8 p-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-lead font-semibold text-ink">Weekly Platform Volume</h2>
              <p className="text-caption text-body-muted">Verified Stripe charges & deposits across all portals</p>
            </div>
            <Link href="/admin/payments" className="text-caption font-semibold text-ink hover:text-amber transition-colors">
              View payments <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <InteractiveBarChart data={GMV_DATA} />
        </SpotlightCard>

        <div className="lg:col-span-4 space-y-6">
          <SpotlightCard className="p-6">
            <h2 className="text-body font-semibold text-ink mb-4">Compliance Health</h2>
            <ProgressRing
              percent={96}
              label="96% compliant"
              sublabel="4 vehicles with MOT renewal due in 14 days"
            />
          </SpotlightCard>

          <SpotlightCard className="p-6 space-y-2.5">
            <h2 className="text-body font-semibold text-ink mb-2">Admin Controls</h2>
            <Link href="/admin/applications" className="block">
              <Button onClick={() => notify("Opening applications", "info")} className="w-full justify-between">
                Review applications <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/admin/users" className="block">
              <Button variant="ghost" onClick={() => notify("Opening users", "info")} className="w-full justify-between">
                Manage users & roles <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/admin/fee-settings" className="block">
              <Button variant="ghost" onClick={() => notify("Opening fee settings", "info")} className="w-full justify-between">
                Configure platform fees <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </SpotlightCard>
        </div>
      </div>
    </div>
  );
}
