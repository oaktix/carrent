"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { DashboardShell } from "@/components/dashboard-shell";
import { useOnboarding } from "@/lib/onboarding";

export default function OwnerLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { complete } = useOnboarding();

  useEffect(() => {
    if (complete === false) {
      router.replace("/onboard");
    }
  }, [complete, router]);

  if (complete === false) return null;

  return <DashboardShell role="owner" userName="Alex">{children}</DashboardShell>;
}
