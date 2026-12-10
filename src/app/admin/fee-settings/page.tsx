"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Input, Button } from "@/components/ui";

export default function AdminFeeSettings() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
          <div ref={contentRef} className="space-y-8 max-w-2xl">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Fee settings</h2>

        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <h3 className="text-body font-semibold text-ink mb-4">Managed-fleet fee</h3>
          <p className="text-caption text-body-muted mb-4">Default managed-fleet management fee.</p>
          <form className="space-y-4">
            <Input label="Fee percentage (%)" type="number" defaultValue="10" />
            <p className="text-[11px] text-body-muted">This applies to gross rental income for managed-fleet vehicles.</p>
            <Button type="submit" className="w-full">Save fee</Button>
          </form>
        </div>
      </div>
  );
}
