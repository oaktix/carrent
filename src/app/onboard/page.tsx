"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useGsapReveal } from "@/lib/animations";
import { PublicShell } from "@/components/navigation";
import { useOnboarding } from "@/lib/onboarding";
import { WelcomeRoleStep } from "@/components/onboarding/steps/welcome-role";
import { AccountDetailsStep } from "@/components/onboarding/steps/account-details";
import { RoleSetupStep } from "@/components/onboarding/steps/role-setup";
import { CompletionStep } from "@/components/onboarding/steps/completion";

type Step = 1 | 2 | 3 | 4;

export default function Onboard() {
  const router = useRouter();
  const pathname = usePathname();
  const { role, name, step: storedStep, complete, update } = useOnboarding();
  const contentRef = useRef<HTMLDivElement>(null);
  const [userStep, setUserStep] = useState<Step | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  // Redirect to role dashboard once onboarding is complete.
  useEffect(() => {
    if (complete) {
      const href = role === "owner" ? "/owner/dashboard" : "/driver/dashboard";
      if (pathname !== href) router.replace(href);
    }
  }, [complete, role, pathname, router]);

  // Resolve which step to show: resume from stored state on load, otherwise 1.
  const baseStep: Step = role ? (storedStep as Step) : 1;
  const step: Step = userStep ?? baseStep;

  const handleRoleSelect = (r: "driver" | "owner") => {
    setUserStep(2);
    // @if DEMO_SWAP_TO_SUPABASE: replace update() with auth.signUp + profiles.upsert({ role: r, onboarding_step: 2 })
    update({ role: r, step: 2 });
  };

  const handleAccountSave = (fullName: string) => {
    setUserStep(3);
    // @if DEMO_SWAP_TO_SUPABASE: persist full_name + onboarding_step: 3 via Supabase
    update({ name: fullName, step: 3 });
  };

  const handleRoleSetupDone = () => {
    setUserStep(4);
    // @if DEMO_SWAP_TO_SUPABASE: persist onboarding_step: 4 via Supabase
    update({ step: 4 });
  };

  // No active session in demo — this page is the post-sign-in flow. A fresh
  // visit begins at step 1 (implicit demo session).
  if (complete) {
    const href = role === "owner" ? "/owner/dashboard" : "/driver/dashboard";
    router.replace(href);
    return null;
  }

  return (
    <PublicShell>
      <div ref={contentRef} className="bg-bone text-ink py-12 lg:py-20 min-h-[calc(100vh-4rem)]">
        <div className="max-w-md mx-auto px-4">
          <div className="mb-8">
            <div className="w-10 h-10 rounded-xl bg-amber text-white font-bold text-lg flex items-center justify-center mx-auto mb-4">
              C
            </div>
            <h1 className="text-display-lg text-ink mb-2">Setting up your account</h1>
            <p className="text-caption text-body-muted text-center">
              A few quick steps and you&rsquo;ll be ready to go.
            </p>
          </div>

          {step === 1 && (
            <WelcomeRoleStep onComplete={handleRoleSelect} />
          )}
          {step === 2 && role && (
            <AccountDetailsStep role={role} defaultName={name || ""} onComplete={handleAccountSave} />
          )}
          {step === 3 && role && (
            <RoleSetupStep role={role} onComplete={handleRoleSetupDone} />
          )}
          {step === 4 && role && (
            <CompletionStep role={role} name={name || ""} />
          )}

          {!complete && (
            <p className="mt-8 text-center text-[10px] text-body-muted/60 uppercase tracking-wider">
              <span
                className="text-ink hover:text-amber font-semibold underline underline-offset-4 cursor-pointer"
                onClick={() => {
                  update({ role: null, name: "", step: 1, complete: false });
                  setUserStep(1);
                }}
              >
                Start over
              </span>
            </p>
          )}
        </div>
      </div>
    </PublicShell>
  );
}
