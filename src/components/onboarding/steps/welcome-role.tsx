"use client";

import { useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { User, Briefcase } from "lucide-react";
import { Button } from "@/components/ui";
import { OnboardingStepper } from "@/components/onboarding/stepper";
import { cn } from "@/lib/utils";

type RoleCard = {
  value: "driver" | "owner";
  label: string;
  desc: string;
  encouraging: string;
  icon: React.ReactNode;
};

const ROLES: RoleCard[] = [
  {
    value: "driver",
    label: "Driver / Renter",
    desc: "Rent vehicles for private-hire or ride-hailing.",
    encouraging: "Great choice — you're 1 step closer to hitting the road.",
    icon: <User className="w-5 h-5" />,
  },
  {
    value: "owner",
    label: "Vehicle Owner",
    desc: "List vehicles and earn weekly income.",
    encouraging: "Great choice — list your first car and start earning.",
    icon: <Briefcase className="w-5 h-5" />,
  },
];

export function WelcomeRoleStep({
  onComplete,
}: {
  onComplete: (role: "driver" | "owner") => void;
}) {
  const [role, setRole] = useState<"driver" | "owner" | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleSelect = (r: "driver" | "owner") => {
    setRole(r);
  };

  const handleContinue = () => {
    if (!role) return;
    setSubmitting(true);
    // Simulate save; real impl persists via useOnboarding.update + Supabase.
    setTimeout(() => {
      setSubmitting(false);
      onComplete(role);
    }, 500);
  };

  const activeRole = ROLES.find((r) => r.value === role);

  return (
    <div ref={contentRef} className="space-y-6 max-w-md mx-auto">
      <OnboardingStepper
        step={1}
        label="Welcome & role"
        encouraging="Welcome to Carrent! Let's get you set up in 4 quick steps. Who are you?"
      />

      <div className="text-center mb-8">
        <div className="w-12 h-12 rounded-xl bg-amber text-white font-bold text-xl flex items-center justify-center mx-auto mb-4">
          C
        </div>
        <h1 className="text-display-lg text-ink mb-2">Create your account</h1>
        <p className="text-caption text-body-muted">Join Carrent as a driver or vehicle owner.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {ROLES.map((r) => {
          const active = role === r.value;
          const done = active;
          return (
            <button
              key={r.value}
              type="button"
              onClick={() => handleSelect(r.value)}
              disabled={submitting}
              className={cn(
                "flex flex-col items-center justify-between gap-3 p-5 rounded-xl border transition-all duration-150 active:scale-95 cursor-pointer disabled:opacity-60 disabled:pointer-events-none",
                active
                  ? "border-amber bg-amber/15 shadow-xs"
                  : "border-hairline bg-bone hover:border-hairline-strong hover:bg-canvas-parchment"
              )}
            >
              <div
                className={cn(
                  "w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-colors",
                  active ? "bg-amber text-white" : "bg-canvas-parchment text-body-muted"
                )}
              >
                {r.icon}
              </div>
              <div className="text-center">
                <span className="text-caption font-semibold text-ink">{r.label}</span>
                <span className="text-xs text-body-muted leading-snug">{r.desc}</span>
              </div>
              {done && (
                <div className="w-7 h-7 rounded-full bg-amber flex items-center justify-center text-white text-xs font-bold">
                  ✓
                </div>
              )}
            </button>
          );
        })}
      </div>

      {activeRole && (
        <div className="rounded-xl border border-hairline bg-surface-pearl p-4 text-center">
          <p className="text-body text-ink font-semibold">{activeRole.encouraging}</p>
        </div>
      )}

      <Button
        type="button"
        onClick={handleContinue}
        disabled={!role || submitting}
        loading={submitting}
        className="w-full"
      >
        Continue <span className="w-4 h-4 ml-1.5">▸</span>
      </Button>
    </div>
  );
}
