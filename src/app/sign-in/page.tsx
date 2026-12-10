"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/navigation";
import { Button, Input } from "@/components/ui";
import { useOnboarding } from "@/lib/onboarding";

export default function SignIn() {
  const router = useRouter();
  const { complete, role } = useOnboarding();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      // Existing accounts: if onboarding is already complete, go straight to the
      // role dashboard. Otherwise route through /onboard to finish setup.
      const isOwner = role === "owner";
      if (complete) {
        router.push(isOwner ? "/owner/dashboard" : "/driver/dashboard");
      } else {
        router.push("/onboard");
      }
    }, 600);
  };

  return (
    <PublicShell>
      <div className="bg-bone text-ink py-12 lg:py-20">
        <div className="max-w-md mx-auto px-4">
          <div className="rounded-2xl border border-hairline bg-surface-pearl p-6 sm:p-8">
            <div className="text-center mb-8">
              <div className="w-12 h-12 rounded-xl bg-amber text-white font-bold text-xl flex items-center justify-center mx-auto mb-4">
                C
              </div>
              <h1 className="text-display-lg text-ink mb-2">Welcome back</h1>
              <p className="text-caption text-body-muted">Sign in to your Carrent account</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Email address"
                placeholder="you@example.com"
                type="email"
                leftIcon={<Mail className="w-4 h-4" />}
                required
              />

              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                leftIcon={<Lock className="w-4 h-4" />}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="text-body-muted hover:text-ink p-1 cursor-pointer"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
                required
              />

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-caption text-body-muted cursor-pointer">
                  <input type="checkbox" className="rounded border-hairline-strong accent-amber" />
                  Remember me
                </label>
                <Link href="/contact" className="text-caption text-ink hover:text-amber font-semibold transition-colors">
                  Need help?
                </Link>
              </div>

              <Button type="submit" loading={submitting} className="w-full">
                Sign in <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-hairline">
              <p className="text-xs font-semibold text-body-muted uppercase tracking-wider text-center mb-3">
                Quick portal preview
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Link href="/driver/dashboard">
                  <Button variant="ghost" size="sm" className="w-full">
                    Driver
                  </Button>
                </Link>
                <Link href="/owner/dashboard">
                  <Button variant="ghost" size="sm" className="w-full">
                    Owner
                  </Button>
                </Link>
                <Link href="/operations/overview">
                  <Button variant="ghost" size="sm" className="w-full">
                    Operations
                  </Button>
                </Link>
                <Link href="/admin/overview">
                  <Button variant="ghost" size="sm" className="w-full">
                    Admin
                  </Button>
                </Link>
              </div>
            </div>

            <p className="text-center text-caption text-body-muted mt-6">
              Don&rsquo;t have an account?{" "}
              <Link href="/register" className="text-ink hover:text-amber font-semibold underline underline-offset-4">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
