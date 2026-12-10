"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, User, Phone, ArrowRight, Briefcase } from "lucide-react";
import { PublicShell } from "@/components/navigation";
import { Button, Input } from "@/components/ui";
import { cn } from "@/lib/utils";
import { useOnboarding } from "@/lib/onboarding";

const ROLES: { value: "driver" | "owner"; label: string; desc: string }[] = [
  { value: "driver", label: "Driver / Renter", desc: "Rent vehicles for private-hire or ride-hailing." },
  { value: "owner", label: "Vehicle Owner", desc: "List vehicles and earn weekly income." },
];

export default function Register() {
  const router = useRouter();
  const { update } = useOnboarding();
  const [role, setRole] = useState<"driver" | "owner">("driver");
  const [fullName, setFullName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    setSubmitting(true);
    // Persist role + name into onboarding state, then hand off to the /onboard flow.
    // @if DEMO_SWAP_TO_SUPABASE: replace update() with auth.signUp + profiles.upsert({ role, onboarding_step: 2 })
    update({ role, name: fullName.trim(), step: 2 });
    setTimeout(() => {
      setSubmitting(false);
      router.push("/onboard");
    }, 600);
  };

  return (
    <PublicShell>
      <div className="bg-bone text-ink py-12 lg:py-20">
        <div className="max-w-md mx-auto px-4">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-amber text-white font-bold text-xl flex items-center justify-center mx-auto mb-4">
              C
            </div>
            <h1 className="text-display-lg text-ink mb-2">Create an account</h1>
            <p className="text-caption text-body-muted">Join Carrent as a driver or vehicle owner.</p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {ROLES.map((r) => {
              const active = role === r.value;
              return (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setRole(r.value)}
                  disabled={submitting}
                  className={cn(
                    "flex flex-col items-center text-center gap-2 p-4 rounded-xl border transition-colors cursor-pointer disabled:opacity-60 disabled:pointer-events-none",
                    active
                      ? "border-amber bg-amber/15"
                      : "border-hairline bg-bone hover:border-hairline-strong"
                  )}
                >
                  <div
                    className={cn(
                      "w-9 h-9 rounded-full flex items-center justify-center",
                      active ? "bg-amber text-white" : "bg-canvas-parchment text-body-muted"
                    )}
                  >
                    {r.value === "driver" ? <User className="w-4 h-4" /> : <Briefcase className="w-4 h-4" />}
                  </div>
                  <span className="text-caption font-semibold text-ink">{r.label}</span>
                  <span className="text-xs text-body-muted leading-snug">{r.desc}</span>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full name"
              placeholder="Jane Smith"
              leftIcon={<User className="w-4 h-4" />}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <Input label="Email address" placeholder="you@example.com" leftIcon={<Mail className="w-4 h-4" />} type="email" required />
            <Input label="Phone number" placeholder="+44 7xxx xxx xxx" leftIcon={<Phone className="w-4 h-4" />} type="tel" required />
            <Input label="Password" type="password" placeholder="••••••••" leftIcon={<Lock className="w-4 h-4" />} required />

            <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
              <input type="checkbox" required className="mt-1 rounded border-hairline-strong accent-amber" />
              <span className="text-caption text-body-muted">
                I agree to the{" "}
                <Link href="/faqs" className="text-ink font-semibold underline underline-offset-2">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/faqs" className="text-ink font-semibold underline underline-offset-2">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            <Button type="submit" loading={submitting} className="w-full">
              Create account <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </form>

          <p className="text-center text-caption text-body-muted pt-2">
            Already have an account?{" "}
            <Link href="/sign-in" className="text-ink hover:text-amber font-semibold underline underline-offset-4">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </PublicShell>
  );
}
