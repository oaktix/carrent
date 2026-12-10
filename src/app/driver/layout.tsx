"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { DashboardShell } from "@/components/dashboard-shell";
import { useOnboarding } from "@/lib/onboarding";

export default function DriverLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { complete } = useOnboarding();

  // Gate: incomplete onboarding routes to /onboard.
  useEffect(() => {
    if (complete === false) {
      router.replace("/onboard");
    }
  }, [complete, router]);

  if (complete === false) return null;

  return <DashboardShell role="driver" userName="Jane">{children}</DashboardShell>;
}
