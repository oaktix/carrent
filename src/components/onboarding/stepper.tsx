"use client";

import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProgressRing } from "@/components/dashboard-widgets";

type OnboardingStepperProps = {
  step: number; // 1..4
  total?: number;
  label: string;
  encouraging: string;
};

const STEP_LABELS: Record<number, string> = {
  1: "Welcome & role",
  2: "Account details",
  3: "Role setup",
  4: "You're all set",
};

export function OnboardingStepper({
  step,
  total = 4,
  label,
  encouraging,
}: OnboardingStepperProps) {
  const percent = Math.round(((step - 1) / Math.max(total - 1, 1)) * 100);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <span className="text-caption font-semibold text-body-muted uppercase tracking-wider">
          Step {step} of {total}
        </span>
        <span className="text-body font-bold text-ink">{label}</span>
      </div>

      <div className="flex items-center gap-2">
        {[1, 2, 3, 4].map((n) => {
          const active = n === step;
          const done = n < step;
          return (
            <div
              key={n}
              className={cn(
                "flex-1 relative h-2 rounded-full overflow-hidden",
                done ? "bg-amber" : "bg-hairline"
              )}
            >
              {active && (
                <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-amber" />
              )}
              {done && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <ChevronRight
                    className="w-3 h-3 text-white"
                    style={{ transform: "rotate(45deg)" }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <ProgressRing
        percent={percent}
        label={STEP_LABELS[step]}
        sublabel={encouraging}
      />
    </div>
  );
}
