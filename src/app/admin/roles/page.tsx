"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";

export default function AdminRoles() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
          <div ref={contentRef} className="space-y-8 max-w-2xl">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Roles & permissions</h2>
        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <div className="space-y-3">
            {["Super administrator", "Administrator", "Fleet manager", "Driver", "Owner", "Mechanic"].map((r) => (
              <div key={r} className="flex items-center justify-between p-3 rounded-lg border border-hairline">
                <span className="text-body text-ink">{r}</span>
                <Button variant="ghost" size="sm">Manage</Button>
              </div>
            ))}
          </div>
        </div>
      </div>
  );
}
