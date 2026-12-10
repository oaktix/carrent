"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { BentoKpiCard, ProgressRing } from "@/components/dashboard-widgets";
import { SpotlightCard, ShimmerBadge, MagneticWrap } from "@/components/react-bits";
import { Button, ErrorState } from "@/components/ui";
import { useGsapReveal } from "@/lib/animations";
import { useAppStore } from "@/lib/store";
import {
  Car,
  CreditCard,
  Calendar,
  ShieldCheck,
  MapPin,
  AlertCircle,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ACTIONS = [
  { label: "Browse Vehicles", href: "/browse", icon: Car },
  { label: "Rental Agreement", href: "/driver/agreements", icon: Calendar },
  { label: "Make Payment", href: "/driver/payments", icon: CreditCard },
  { label: "Report Maintenance", href: "/driver/maintenance", icon: AlertCircle },
];

const ACTIVITY = [
  { title: "Weekly rental payment received (£280)", time: "2 hours ago", category: "payments", status: "Succeeded", icon: CreditCard },
  { title: "Rental application approved", time: "1 day ago", category: "compliance", status: "Approved", icon: ShieldCheck },
  { title: "Handover inspection completed", time: "3 days ago", category: "compliance", status: "Completed", icon: MapPin },
  { title: "Upcoming payment scheduled (£280)", time: "In 3 days", category: "payments", status: "Upcoming", icon: Calendar },
];

export default function DriverDashboard() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<"all" | "payments" | "compliance">("all");
  const [error, setError] = useState(false);
  const { docs } = useAppStore();

  const completedDocs = docs.filter((d) => d.status === "approved" || d.status === "submitted").length;
  const docPercent = Math.round((completedDocs / Math.max(docs.length, 1)) * 100);

  useGsapReveal(contentRef, ":scope > *", []);

  const filteredActivity = ACTIVITY.filter((item) =>
    filter === "all" ? true : item.category === filter
  );

  return (
          <div ref={contentRef} className="space-y-6 max-w-7xl mx-auto">
        {/* Top Greeting Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <h1 className="text-display-lg font-semibold tracking-tight text-ink">Driver Overview</h1>
              <ShimmerBadge text="Verified Driver" />
            </div>
            <p className="text-caption text-body-muted">
              Welcome back, Jane. Track your active vehicle, payments, and compliance checklist.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <Link href="/driver/notifications">
              <Button variant="ghost" size="sm">Notifications</Button>
            </Link>
            <MagneticWrap>
              <Link href="/driver/payments">
                <Button size="sm">Pay Weekly Rent</Button>
              </Link>
            </MagneticWrap>
          </div>
        </div>

        {/* Bento KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <BentoKpiCard
            label="Rental Status"
            value="Active"
            sub="Toyota Prius Hybrid"
            badge="In good standing"
            badgeTone="green"
            icon={<Car className="w-4 h-4" />}
          />
          <BentoKpiCard
            label="Next Payment"
            value={280}
            prefix="£"
            sub="Due in 3 days"
            badge="Auto-scheduled"
            badgeTone="amber"
            icon={<CreditCard className="w-4 h-4" />}
          />
          <BentoKpiCard
            label="Deposit Held"
            value={500}
            prefix="£"
            sub="Protected via Stripe"
            badge="Refundable"
            badgeTone="neutral"
            icon={<ShieldCheck className="w-4 h-4" />}
          />
          <BentoKpiCard
            label="Weeks Completed"
            value={12}
            sub="Since Sep 2026"
            badge="100% on-time"
            badgeTone="green"
            icon={<Calendar className="w-4 h-4" />}
          />
        </div>

        {/* Main Bento Grid */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Active Vehicle Card */}
          <SpotlightCard className="lg:col-span-7 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lead font-semibold text-ink">Current Rental</h2>
                <span className="px-2.5 py-1 rounded-pill bg-amber text-white text-xs font-semibold">
                  Managed Fleet
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                <div className="w-full sm:w-44 h-28 rounded-xl overflow-hidden bg-canvas-parchment border border-hairline shrink-0">
                  <img
                    src="/images/vehicles/prius.jpg"
                    alt="Toyota Prius Hybrid"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 space-y-1">
                  <h3 className="text-body font-semibold text-ink">2022 Toyota Prius Hybrid</h3>
                  <p className="text-caption text-body-muted">Glasgow &bull; Plate: SG22 KLM &bull; Hybrid Automatic</p>
                  <div className="pt-2 flex flex-wrap items-center gap-4 text-caption">
                    <span className="font-bold text-ink">£280 / week</span>
                    <span className="text-body-muted">Next billing: Mar 15</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-hairline flex flex-wrap gap-3">
              <Link href="/driver/current-rental" className="flex-1 min-w-[140px]">
                <Button size="sm" className="w-full">
                  Vehicle &amp; Handover Details
                </Button>
              </Link>
              <Link href="/driver/inspections" className="flex-1 min-w-[140px]">
                <Button size="sm" variant="ghost" className="w-full">
                  Inspection Records
                </Button>
              </Link>
            </div>
          </SpotlightCard>

          {/* Verification Readiness & Quick Actions */}
          <div className="lg:col-span-5 space-y-6">
            <SpotlightCard className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-body font-semibold text-ink">Verification Checklist</h2>
                <Link href="/driver/verification" className="text-xs font-semibold text-ink hover:text-amber transition-colors">
                  Manage &rarr;
                </Link>
              </div>
              <ProgressRing
                percent={docPercent}
                label={docPercent === 100 ? "All checks submitted" : `${completedDocs} of ${docs.length} submitted`}
                sublabel="UK Licence, PHV Badge, Proof of Address & Insurance"
              />
            </SpotlightCard>

            <SpotlightCard className="p-6">
              <h2 className="text-body font-semibold text-ink mb-3">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-2.5">
                {ACTIONS.map((a) => {
                  const Icon = a.icon;
                  return (
                    <Link
                      key={a.label}
                      href={a.href}
                      className="flex items-center gap-2.5 p-3 rounded-xl border border-hairline bg-bone hover:border-amber transition-colors text-caption font-medium text-ink"
                    >
                      <Icon className="w-4 h-4 text-amber shrink-0" />
                      <span className="truncate">{a.label}</span>
                    </Link>
                  );
                })}
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* Recent Activity Timeline */}
        <SpotlightCard className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h2 className="text-lead font-semibold text-ink">Recent Activity</h2>
            <div className="flex items-center gap-1.5 bg-bone p-1 rounded-pill border border-hairline">
              {(["all", "payments", "compliance"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={cn(
                    "px-3 py-1 rounded-pill text-xs font-semibold capitalize transition-colors cursor-pointer",
                    filter === tab ? "bg-amber text-white" : "text-body-muted hover:text-white"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {error ? (
            <ErrorState
              title="Unable to load activity"
              description="Please check your connection and try again."
              onRetry={() => setError(false)}
            />
          ) : (
            <div className="space-y-2.5">
              {filteredActivity.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-4 p-3.5 rounded-xl border border-hairline bg-bone hover:border-hairline-strong transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-surface-pearl border border-hairline flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-ink" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-caption font-semibold text-ink truncate">{item.title}</p>
                        <p className="text-xs text-body-muted">{item.time}</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-pill bg-surface-pearl border border-hairline text-xs font-semibold text-ink shrink-0">
                      <CheckCircle2 className="w-3 h-3 text-amber" />
                      {item.status}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </SpotlightCard>
      </div>
  );
}
