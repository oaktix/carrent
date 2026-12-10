"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  MapPin,
  CreditCard,
  Car,
  ChevronRight,
  ShieldCheck,
  Star,
  CheckCircle2,
  Briefcase,
  ArrowDown,
} from "lucide-react";
import { PublicShell } from "@/components/navigation";
import { useLenis } from "@/components/providers";
import { Button } from "@/components/ui";
import {
  SpotlightCard,
  ShimmerBadge,
  MagneticWrap,
  RollingCounter,
} from "@/components/react-bits";
import { useScrollReveal } from "@/lib/animations";
import { VEHICLES } from "@/lib/vehicles";
import { cn } from "@/lib/utils";

const STATS = [
  { label: "Vehicles Available", value: 1200, suffix: "+", decimals: 0 },
  { label: "Verified Drivers", value: 5000, suffix: "+", decimals: 0 },
  { label: "UK Cities", value: 12, suffix: "", decimals: 0 },
  { label: "Driver Rating", value: 4.9, suffix: "", decimals: 1 },
];

const HOW_STEPS = [
  {
    title: "Search & Choose",
    desc: "Browse approved private-hire and ride-hailing vehicles, compare weekly rates, deposits and terms.",
    icon: Car,
  },
  {
    title: "Apply & Verify",
    desc: "Submit your driving licence, private-hire badge and proof of address for verification.",
    icon: ShieldCheck,
  },
  {
    title: "Sign & Pay",
    desc: "Review your rental agreement, sign digitally, and pay your deposit and first charge via Stripe.",
    icon: CreditCard,
  },
  {
    title: "Inspect & Drive",
    desc: "Complete the photo handover inspection, collect the keys, and start earning.",
    icon: MapPin,
  },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const fleetRef = useRef<HTMLDivElement>(null);
  const darkRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const previewImgRef = useRef<HTMLImageElement>(null);
  const lenis = useLenis();

  const showcaseVehicles = [VEHICLES[0], VEHICLES[2], VEHICLES[5]];
  const [activeIdx, setActiveIdx] = useState(0);
  const activeVehicle = showcaseVehicles[activeIdx];

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".hero-stagger", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.65, stagger: 0.09, clearProps: "transform,opacity" })
        .fromTo(".hero-showcase", { opacity: 0, y: 28, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, clearProps: "transform,opacity" }, "-=0.4");
    }, el);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!previewImgRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      previewImgRef.current,
      { opacity: 0.4, scale: 1.03 },
      { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" }
    );
  }, [activeIdx]);

  useScrollReveal(fleetRef, ".fleet-card", []);
  useScrollReveal(darkRef, ".dark-reveal", []);
  useScrollReveal(stepsRef, ".step-card", []);

  const scrollToHow = () => {
    if (lenis) {
      lenis.scrollTo("#how-it-works", { offset: -72, duration: 1.1 });
    } else {
      document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <PublicShell>
      <div className="bg-bone text-ink">
        {/* Hero Section — Dark Egyptian Blue */}
        <section
          ref={heroRef}
          className="relative overflow-hidden bg-gradient-to-br from-stone-blue via-egyptian to-stone-blue text-white border-b border-white/10"
        >
          <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="hero-stagger">
                  <ShimmerBadge
                    text="UK & Scotland-First Fleet Platform"
                    className="bg-white/10 border-white/20 text-white"
                  />
                </div>
                <h1 className="hero-stagger text-hero-display text-white">
                  Rent the right vehicle.
                  <br />
                  Drive your earnings forward.
                </h1>
                <p className="hero-stagger text-lead text-white/80 max-w-xl">
                  A trusted vehicle rental and fleet management platform connecting private-hire and ride-hailing
                  drivers with vehicle owners. Search, verify, sign and pay in one place.
                </p>
                <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
                  <MagneticWrap>
                    <Link href="/browse">
                      <Button size="lg">
                        Browse Vehicles <ChevronRight className="w-4 h-4 ml-1.5" />
                      </Button>
                    </Link>
                  </MagneticWrap>
                  <Link href="/for-owners">
                    <Button
                      variant="ghost"
                      size="lg"
                      className="bg-white/10 border-white/25 text-white hover:bg-white/20"
                    >
                      List Your Vehicle
                    </Button>
                  </Link>
                  <button
                    type="button"
                    onClick={scrollToHow}
                    className="inline-flex items-center gap-1.5 text-caption font-semibold text-white/75 hover:text-white transition-colors cursor-pointer px-2 py-2"
                  >
                    How it works <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="hero-stagger text-caption text-white/65">
                  Vehicle availability and eligibility are subject to final checks and confirmation.
                </p>
              </div>

              {/* Interactive Hero Vehicle Switcher */}
              <div className="lg:col-span-6 hero-showcase">
                <SpotlightCard
                  spotlightColor="rgba(224, 36, 26, 0.25)"
                  className="p-5 bg-surface-tile-2/90 border-white/15 shadow-lg"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-1.5">
                      {showcaseVehicles.map((v, idx) => (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setActiveIdx(idx)}
                          className={cn(
                            "px-3 py-1.5 rounded-pill text-xs font-semibold transition-colors cursor-pointer",
                            idx === activeIdx
                              ? "bg-amber text-white"
                              : "bg-white/10 text-white/75 hover:text-white border border-white/15"
                          )}
                        >
                          {v.model}
                        </button>
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-white/70">
                      {activeVehicle.managementMode}
                    </span>
                  </div>

                  <Link href={`/vehicle/${activeVehicle.id}`} className="group block">
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-surface-tile-3 mb-4">
                      <img
                        ref={previewImgRef}
                        src={activeVehicle.image}
                        alt={activeVehicle.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-pill bg-amber text-white font-semibold text-xs">
                        Ready in {activeVehicle.location}
                      </span>
                      <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-pill bg-surface-tile-1/90 border border-white/15">
                        <Star className="w-3.5 h-3.5 fill-amber text-amber" />
                        <span className="text-xs font-semibold text-white">{activeVehicle.rating}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between px-1">
                      <div>
                        <h2 className="text-lead font-semibold text-white group-hover:text-amber transition-colors">
                          {activeVehicle.year} {activeVehicle.title}
                        </h2>
                        <p className="text-caption text-white/70">
                          {activeVehicle.fuel} &bull; {activeVehicle.transmission} &bull; Deposit {activeVehicle.deposit}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-display-md font-bold text-white">{activeVehicle.price}</span>
                        <span className="block text-xs text-white/65">per week</span>
                      </div>
                    </div>
                  </Link>
                </SpotlightCard>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Strip with Rolling Counters */}
        <section className="py-12 bg-surface-pearl border-b border-hairline">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {STATS.map((stat) => (
                <SpotlightCard key={stat.label} className="p-6 bg-bone text-center">
                  <div className="text-display-lg font-bold text-ink mb-1">
                    <RollingCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </div>
                  <div className="text-caption text-body-muted">{stat.label}</div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Vehicles */}
        <section ref={fleetRef} className="py-16 lg:py-20 bg-bone">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="text-display-lg text-ink">Available across Scotland</h2>
                <p className="text-body text-body-muted mt-2">
                  Approved vehicles ready for private-hire, ride-hailing, and commercial use.
                </p>
              </div>
              <Link
                href="/browse"
                className="inline-flex items-center gap-1 text-button-utility text-ink hover:text-amber transition-colors"
              >
                View all vehicles <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VEHICLES.slice(0, 3).map((vehicle) => (
                <Link key={vehicle.id} href={`/vehicle/${vehicle.id}`} className="group block fleet-card">
                  <SpotlightCard className="hover:border-amber h-full flex flex-col">
                    <div className="relative h-52 bg-canvas-parchment overflow-hidden">
                      <img
                        src={vehicle.image}
                        alt={vehicle.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-pill bg-surface-pearl/95 border border-hairline">
                        <Star className="w-3.5 h-3.5 fill-amber text-amber" />
                        <span className="text-xs font-semibold text-ink">{vehicle.rating}</span>
                      </div>
                      <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-pill bg-amber text-white font-semibold text-xs">
                        {vehicle.managementMode}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="text-body font-semibold text-ink group-hover:text-amber transition-colors">
                            {vehicle.year} {vehicle.title}
                          </h3>
                          <span className="text-body font-bold text-ink shrink-0">{vehicle.price}</span>
                        </div>
                        <p className="text-caption text-body-muted mb-3">
                          {vehicle.location} &bull; {vehicle.fuel} &bull; {vehicle.transmission}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-hairline flex items-center justify-between text-caption">
                        <span className="text-body-muted">Deposit {vehicle.deposit}</span>
                        <span className="font-semibold text-ink inline-flex items-center gap-1">
                          View details <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Dark Alternating Section: Built for Drivers & Owners */}
        <section ref={darkRef} className="py-16 lg:py-24 bg-surface-tile-1 text-white">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6 dark-reveal">
                <ShimmerBadge text="Dual-Mode Operating Platform" className="bg-surface-tile-2" />
                <h2 className="text-display-lg text-white">Built for drivers &amp; fleet owners</h2>
                <p className="text-body text-white/75">
                  Whether you&rsquo;re a driver looking for your next licensed vehicle or an owner seeking reliable
                  weekly income, Carrent centralises verification, agreements, Stripe payments and digital inspections.
                </p>
                <div className="space-y-4 pt-2">
                  {[
                    "Role-based portals for Drivers, Owners, Operations & Admin",
                    "Self-managed or full Managed-Fleet operations",
                    "Digital handover & return inspections with photo evidence",
                    "Transparent Stripe rental charges, deposits & owner payouts",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-amber shrink-0 mt-0.5" />
                      <span className="text-caption text-white/85">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4 dark-reveal">
                <SpotlightCard
                  spotlightColor="rgba(224, 36, 26, 0.22)"
                  className="bg-surface-tile-2 border-white/10 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-amber text-white flex items-center justify-center mb-4">
                      <Car className="w-5 h-5" />
                    </div>
                    <h3 className="text-lead font-semibold text-white mb-2">For Drivers</h3>
                    <p className="text-caption text-white/70 mb-6">
                      Verify your documents once, apply for compliant vehicles, and manage rentals from your phone.
                    </p>
                  </div>
                  <Link href="/browse">
                    <Button className="w-full">Find a Vehicle</Button>
                  </Link>
                </SpotlightCard>

                <SpotlightCard
                  spotlightColor="rgba(224, 36, 26, 0.22)"
                  className="bg-surface-tile-2 border-white/10 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-white/10 text-amber flex items-center justify-center mb-4">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <h3 className="text-lead font-semibold text-white mb-2">For Owners</h3>
                    <p className="text-caption text-white/70 mb-6">
                      List your fleet, set weekly rates, and choose self-managed or hands-off managed operations.
                    </p>
                  </div>
                  <Link href="/for-owners">
                    <Button variant="ghost" className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20">
                      Owner Benefits
                    </Button>
                  </Link>
                </SpotlightCard>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" ref={stepsRef} className="py-16 lg:py-24 bg-bone">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-display-lg text-ink mb-3">How Carrent works</h2>
              <p className="text-body text-body-muted">
                From discovery to handover, every step is tracked, auditable and mobile-ready.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {HOW_STEPS.map((step, i) => {
                const Icon = step.icon;
                return (
                  <SpotlightCard key={step.title} className="step-card p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-10 h-10 rounded-xl bg-amber text-white flex items-center justify-center font-bold text-sm">
                          {i + 1}
                        </div>
                        <Icon className="w-5 h-5 text-body-muted" />
                      </div>
                      <h3 className="text-body font-semibold text-ink mb-2">{step.title}</h3>
                      <p className="text-caption text-body-muted">{step.desc}</p>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>

            <div className="mt-12 text-center">
              <MagneticWrap>
                <Link href="/how-it-works">
                  <Button variant="ghost" size="lg">
                    Explore Full Process <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </MagneticWrap>
            </div>
          </div>
        </section>
      </div>
    </PublicShell>
  );
}
