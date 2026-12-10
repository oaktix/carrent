"use client";

import { useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { ShieldCheck, FileText, Car, Briefcase } from "lucide-react";
import { Button, Input } from "@/components/ui";
import { OnboardingStepper } from "@/components/onboarding/stepper";

type RoleSetupVariant = "driver" | "owner";

export function RoleSetupStep({
  role,
  onComplete,
}: {
  role: RoleSetupVariant;
  onComplete: () => void;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [businessName, setBusinessName] = useState("");
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const isDriver = role === "driver";

  const encouraging =
    isDriver
      ? "One last setup step — submit your licence and badge to unlock rentals."
      : "One last setup step — add your first vehicle to start earning.";

  const handleContinue = () => {
    if (!isDriver && !businessName.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      onComplete();
    }, 500);
  };

  return (
    <div ref={contentRef} className="space-y-6 max-w-md mx-auto">
      <OnboardingStepper
        step={3}
        label="Role setup"
        encouraging={encouraging}
      />

      <div className="text-center mb-8">
        <div className="w-12 h-12 rounded-xl bg-amber text-white font-bold text-xl flex items-center justify-center mx-auto mb-4">
          C
        </div>
        <h1 className="text-display-lg text-ink mb-2">
          {isDriver ? "Driver setup" : "Owner setup"}
        </h1>
        <p className="text-caption text-body-muted">
          {isDriver
            ? "Complete your driver profile so owners can approve your rentals."
            : "Tell us about your rental business so drivers can find your vehicles."}
        </p>
      </div>

      <div className="rounded-xl border border-hairline bg-surface-pearl p-6">
        {isDriver ? (
          <>
            <div className="flex items-center gap-3 mb-5">
              <ShieldCheck className="w-5 h-5 text-amber shrink-0" />
              <span className="text-body font-semibold text-ink">Verification checklist</span>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 p-3 rounded-lg border border-hairline bg-bone">
                <div className="w-8 h-8 rounded-full bg-amber/20 text-amber flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-body font-medium text-ink">UK driving licence</p>
                  <p className="text-caption text-body-muted">Required before your first rental.</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg border border-hairline bg-bone">
                <div className="w-8 h-8 rounded-full bg-amber/20 text-amber flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-body font-medium text-ink">Private-hire badge</p>
                  <p className="text-caption text-body-muted">Required for ride-hailing rentals.</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg border border-hairline bg-bone">
                <div className="w-8 h-8 rounded-full bg-amber/20 text-amber flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-body font-medium text-ink">Proof of address</p>
                  <p className="text-caption text-body-muted">Required for identity checks.</p>
                </div>
              </div>
            </div>
            <p className="mt-5 text-caption text-body-muted text-center">
              You can upload these anytime in{" "}
              <span className="text-ink font-semibold underline underline-offset-2">Driver Verification</span>.
            </p>
          </>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-5">
              <Briefcase className="w-5 h-5 text-amber shrink-0" />
              <span className="text-body font-semibold text-ink">Rental business</span>
            </div>
            <Input
              label="Business name"
              placeholder="e.g. Glasgow City Cars"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              leftIcon={<Car className="w-4 h-4" />}
              required
            />
            <p className="mt-4 text-caption text-body-muted text-center">
              Add your first vehicle in{" "}
              <span className="text-ink font-semibold underline underline-offset-2">My Vehicles</span>
              after setup to start receiving bookings.
            </p>
          </>
        )}
      </div>

      <Button
        type="button"
        onClick={handleContinue}
        disabled={submitting || (!isDriver && !businessName.trim())}
        loading={submitting}
        className="w-full"
      >
        {isDriver ? "Skip for now" : "Save business"} <span className="w-4 h-4 ml-1.5">▸</span>
      </Button>
    </div>
  );
}
