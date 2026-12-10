"use client";

import { useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Mail, Lock, User, Phone, ArrowRight } from "lucide-react";
import { Button, Input } from "@/components/ui";
import { OnboardingStepper } from "@/components/onboarding/stepper";

export function AccountDetailsStep({
  role,
  onComplete,
  defaultName = "",
}: {
  role: "driver" | "owner";
  onComplete: (name: string) => void;
  defaultName?: string;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fullName, setFullName] = useState(defaultName || "");
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    // Basic client validation; real impl also runs server-side via Supabase.
    // @if DEMO_SWAP_TO_SUPABASE: validate against auth constraints here.
    if (!fullName.trim()) next.full_name = "Full name is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      onComplete(fullName.trim());
    }, 500);
  };

  return (
    <div ref={contentRef} className="space-y-6 max-w-md mx-auto">
      <OnboardingStepper
        step={2}
        label="Account details"
        encouraging="Just a few details to create your account — nearly there."
      />

      <div className="text-center mb-8">
        <div className="w-12 h-12 rounded-xl bg-amber text-white font-bold text-xl flex items-center justify-center mx-auto mb-4">
          C
        </div>
        <h1 className="text-display-lg text-ink mb-2">Your details</h1>
        <p className="text-caption text-body-muted">
          Tell us who you are so we can set up your {role === "driver" ? "driver" : "owner"} profile.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          id="onboard-full-name"
          label="Full name"
          placeholder="Jane Smith"
          leftIcon={<User className="w-4 h-4" />}
          error={errors.full_name}
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <Input
          label="Email address"
          placeholder="you@example.com"
          leftIcon={<Mail className="w-4 h-4" />}
          type="email"
          error={errors.email}
          required
        />
        <Input
          label="Phone number"
          placeholder="+44 7xxx xxx xxx"
          leftIcon={<Phone className="w-4 h-4" />}
          type="tel"
          error={errors.phone}
          required
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          leftIcon={<Lock className="w-4 h-4" />}
          error={errors.password}
          required
        />

        <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
          <input type="checkbox" required className="mt-1 rounded border-hairline-strong accent-amber" />
          <span className="text-caption text-body-muted">
            I agree to the{" "}
            <span className="text-ink font-semibold underline underline-offset-2">
              Terms of Service
            </span>{" "}
            and{" "}
            <span className="text-ink font-semibold underline underline-offset-2">
              Privacy Policy
            </span>
            .
          </span>
        </label>

        <Button type="submit" loading={submitting} className="w-full">
          Save & continue <ArrowRight className="w-4 h-4 ml-1.5" />
        </Button>
      </form>

      <p className="text-center text-caption text-body-muted">
        Already have an account?{" "}
        <span className="text-ink hover:text-amber font-semibold underline underline-offset-4 cursor-pointer">
          Sign in
        </span>
      </p>
    </div>
  );
}
