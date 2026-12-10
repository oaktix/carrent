"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronRight, DollarSign, ShieldCheck, Users, Settings } from "lucide-react";
import { PublicShell } from "@/components/navigation";
import { Button } from "@/components/ui";
import { useGsapReveal } from "@/lib/animations";

const OWNER_BENEFITS = [
  {
    title: "Earn rental income",
    desc: "List your vehicle and earn predictable weekly income from verified private-hire drivers.",
    icon: DollarSign,
  },
  {
    title: "Full rate control",
    desc: "Set your own weekly rates, availability, minimum term and security deposit per vehicle.",
    icon: Settings,
  },
  {
    title: "Verified drivers",
    desc: "Drivers complete identity, driving licence and private-hire badge checks before approval.",
    icon: ShieldCheck,
  },
  {
    title: "Managed fleet option",
    desc: "Prefer hands-off? Our operations team handles handovers, inspections and maintenance.",
    icon: Users,
  },
];

export default function ForOwners() {
  const benefitsRef = useRef<HTMLDivElement>(null);
  useGsapReveal(benefitsRef, ".benefit-card", []);

  return (
    <PublicShell>
      <div className="bg-bone text-ink py-12 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h1 className="text-hero-display text-ink mb-5">Turn your vehicle into income</h1>
            <p className="text-lead text-body-muted">
              List your vehicle on Carrent and earn from verified private-hire and ride-hailing drivers. Choose
              self-managed control or let our operations team handle everything.
            </p>
          </div>

          <div ref={benefitsRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OWNER_BENEFITS.map((b) => (
              <div
                key={b.title}
                className="benefit-card rounded-2xl border border-hairline bg-surface-pearl p-6 hover:border-amber transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-amber/15 text-ink flex items-center justify-center mb-4">
                  <b.icon className="w-5 h-5" />
                </div>
                <h2 className="text-body font-semibold text-ink mb-2">{b.title}</h2>
                <p className="text-caption text-body-muted">{b.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-display-lg text-ink">How it works for owners</h2>
              <div className="space-y-5">
                <OwnerStep
                  number={1}
                  title="Register & onboard"
                  desc="Create your owner account and submit ownership or authority-to-rent evidence."
                />
                <OwnerStep
                  number={2}
                  title="Add your vehicle"
                  desc="Upload photos, compliance documents, weekly rate, deposit and availability."
                />
                <OwnerStep
                  number={3}
                  title="Choose management mode"
                  desc="Select self-managed or managed-fleet service per vehicle."
                />
                <OwnerStep
                  number={4}
                  title="Get booked & paid"
                  desc="Approve applications, track digital inspections and receive Stripe payouts."
                />
              </div>
            </div>

            <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-canvas-parchment mb-5">
                <img
                  src="/images/vehicles/bmw3.jpg"
                  alt="Owner fleet vehicle"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-body font-semibold text-ink">Average owner earnings</h3>
                  <p className="text-caption text-body-muted">Self-managed or Managed Fleet</p>
                </div>
                <div className="text-right">
                  <span className="text-display-md font-bold text-ink">£280–£350</span>
                  <span className="block text-xs text-body-muted">per week</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 rounded-2xl bg-surface-tile-1 text-white p-8 lg:p-12 text-center">
            <h2 className="text-display-lg text-white mb-4">Ready to list your vehicle?</h2>
            <p className="text-body text-white/75 mb-8 max-w-xl mx-auto">
              Join fleet owners earning through Carrent. Onboard your first vehicle in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto">
                  List Your Vehicle <ChevronRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
              <Link href="/managed-fleet">
                <Button
                  variant="ghost"
                  size="lg"
                  className="w-full sm:w-auto bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  Explore Managed Fleet
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}

function OwnerStep({ number, title, desc }: { number: number; title: string; desc: string }) {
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
