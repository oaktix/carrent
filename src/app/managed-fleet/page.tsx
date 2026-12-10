"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronRight, Shield, Users, BarChart3, Clock } from "lucide-react";
import { PublicShell } from "@/components/navigation";
import { Button } from "@/components/ui";
import { useGsapReveal } from "@/lib/animations";

const FEATURES = [
  {
    title: "Application review",
    desc: "Our operations team reviews driver applications and verification documents on your behalf.",
    icon: Shield,
  },
  {
    title: "Handover coordination",
    desc: "We schedule and conduct digital handover and return inspections with photo evidence.",
    icon: Clock,
  },
  {
    title: "Maintenance management",
    desc: "Assigned mechanics and service partners handle scheduled upkeep and repairs.",
    icon: Users,
  },
  {
    title: "Clear income reporting",
    desc: "Transparent payout statements, management fees and net earnings tracked in your portal.",
    icon: BarChart3,
  },
];

export default function ManagedFleet() {
  const featuresRef = useRef<HTMLDivElement>(null);
  useGsapReveal(featuresRef, ".feature-card", []);

  return (
    <PublicShell>
      <div className="bg-bone text-ink py-12 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h1 className="text-hero-display text-ink mb-5">Hands-off fleet management</h1>
            <p className="text-lead text-body-muted">
              Prefer not to manage day-to-day operations? Our authorised operations team coordinates driver
              onboarding, inspections, maintenance and rental collection for you.
            </p>
          </div>

          <div ref={featuresRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="feature-card rounded-2xl border border-hairline bg-surface-pearl p-6 hover:border-amber transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-amber/15 text-ink flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5" />
                </div>
                <h2 className="text-body font-semibold text-ink mb-2">{f.title}</h2>
                <p className="text-caption text-body-muted">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-display-lg text-ink mb-6">How managed fleet works</h2>
              <div className="space-y-5">
                <Step number={1} title="Select managed-fleet mode" desc="Choose managed-fleet when onboarding each vehicle." />
                <Step number={2} title="We review & approve" desc="Operations reviews your vehicle and onboarding evidence." />
                <Step number={3} title="Vehicle goes live" desc="Approved vehicles are listed and available for rental." />
                <Step number={4} title="We handle operations" desc="Handovers, inspections, maintenance and collections." />
                <Step number={5} title="You get paid" desc="Receive statements and payouts, minus the configured fee." />
              </div>
            </div>

            <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-canvas-parchment mb-5">
                <img
                  src="/images/vehicles/transporter.jpg"
                  alt="Managed fleet vehicle"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-body font-semibold text-ink">Managed Fleet Service</h3>
                  <p className="text-caption text-body-muted">End-to-end operations &amp; compliance</p>
                </div>
                <span className="px-3 py-1 rounded-pill bg-amber text-white text-xs font-semibold">
                  10% default fee
                </span>
              </div>
            </div>
          </div>

          <div className="mt-20 rounded-2xl bg-surface-tile-1 text-white p-8 lg:p-12 text-center">
            <h2 className="text-display-lg text-white mb-4">Prefer a hands-off service?</h2>
            <p className="text-body text-white/75 mb-8 max-w-xl mx-auto">
              Let our operations team manage your fleet while you focus on growing your portfolio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto">
                  Get Started <ChevronRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
              <Link href="/for-owners">
                <Button
                  variant="ghost"
                  size="lg"
                  className="w-full sm:w-auto bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  Compare Self-Managed
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}

function Step({ number, title, desc }: { number: number; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-3.5">
      <div className="w-8 h-8 rounded-full bg-amber text-white flex items-center justify-center shrink-0 font-bold text-xs">
        {number}
      </div>
      <div>
        <h3 className="text-body font-semibold text-ink">{title}</h3>
        <p className="text-caption text-body-muted">{desc}</p>
      </div>
    </div>
  );
}
