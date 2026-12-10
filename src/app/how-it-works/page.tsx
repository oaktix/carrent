"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronRight, Car, CreditCard, MapPin, ShieldCheck, FileCheck } from "lucide-react";
import { PublicShell } from "@/components/navigation";
import { Button } from "@/components/ui";
import { useGsapReveal } from "@/lib/animations";

const STEPS = [
  {
    title: "Search & choose",
    desc: "Browse approved vehicles, compare weekly rates, deposits and minimum terms.",
    icon: Car,
  },
  {
    title: "Register & verify",
    desc: "Create your account and submit your driving licence, private-hire badge and proof of address.",
    icon: FileCheck,
  },
  {
    title: "Apply & sign",
    desc: "Submit a rental request, review the digital agreement and sign electronically.",
    icon: CreditCard,
  },
  {
    title: "Pay & collect",
    desc: "Pay the refundable deposit and first rental charge via Stripe, then complete handover.",
    icon: MapPin,
  },
  {
    title: "Drive & manage",
    desc: "Track weekly payments, report maintenance and complete return inspection.",
    icon: ShieldCheck,
  },
];

export default function HowItWorks() {
  const stepsRef = useRef<HTMLDivElement>(null);
  useGsapReveal(stepsRef, ".step-card", []);

  return (
    <PublicShell>
      <div className="bg-bone text-ink py-12 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h1 className="text-hero-display text-ink mb-5">Simple, transparent rental</h1>
            <p className="text-lead text-body-muted">
              From search to handover, every step is clear, verified and secure.
            </p>
          </div>

          <div ref={stepsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="step-card rounded-2xl border border-hairline bg-surface-pearl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-9 h-9 rounded-full bg-amber text-white flex items-center justify-center font-bold text-sm">
                        {i + 1}
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-bone border border-hairline flex items-center justify-center text-body-muted">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h2 className="text-body font-semibold text-ink mb-2">{step.title}</h2>
                    <p className="text-caption text-body-muted">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-20 rounded-2xl bg-surface-tile-1 text-white p-8 lg:p-12 text-center">
            <h2 className="text-display-lg text-white mb-4">Ready to start?</h2>
            <p className="text-body text-white/75 mb-8 max-w-xl mx-auto">
              Browse approved vehicles ready for private-hire and ride-hailing use across Scotland &amp; the UK.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/browse">
                <Button size="lg" className="w-full sm:w-auto">
                  Browse Vehicles <ChevronRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
              <Link href="/register">
                <Button
                  variant="ghost"
                  size="lg"
                  className="w-full sm:w-auto bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  Create Driver Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
