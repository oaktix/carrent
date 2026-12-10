"use client";

import Link from "next/link";
import { useGsapReveal } from "@/lib/animations";
import { useRef, useEffect } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";
import { OnboardingStepper } from "@/components/onboarding/stepper";
import { useOnboarding } from "@/lib/onboarding";

export function CompletionStep({
  role,
  name,
}: {
  role: "driver" | "owner";
  name: string;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const { update } = useOnboarding();

  useGsapReveal(contentRef, ":scope > *", []);

  // Mark onboarding complete in localStorage once the completion step is reached.
  // @if DEMO_SWAP_TO_SUPABASE: replace with profiles.update({ onboarding_complete: true })
  useEffect(() => {
    update({ complete: true, step: 4, name });
  }, [update, role, name]);

  const isDriver = role === "driver";

  return (
    <div ref={contentRef} className="space-y-6 max-w-md mx-auto">
      <OnboardingStepper
        step={4}
        label="You're all set"
        encouraging="You're all set! Welcome to Carrent."
      />

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-8 sm:p-12 text-center">
        <div className="w-16 h-16 rounded-full bg-amber/20 text-ink flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-9 h-9 text-amber" />
        </div>
        <h1 className="text-display-lg text-ink mb-3">Account ready</h1>
        <p className="text-body text-body-muted mb-8 max-w-sm mx-auto">
          Welcome to Carrent, {name || "there"}! Your {isDriver ? "driver" : "owner"} account is set up.
        </p>

        <Link
          href={isDriver ? "/driver/dashboard" : "/owner/dashboard"}
          className="block"
        >
          <Button className="w-full lg:w-auto">
            Go to {isDriver ? "Driver" : "Owner"} Dashboard{" "}
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </Link>

        <p className="text-center text-caption text-body-muted mt-6">
          Need to make changes later? Visit your profile in the dashboard.
        </p>
      </div>
    </div>
  );
}
