"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef, useState } from "react";
import { Button } from "@/components/ui";
import { Input } from "@/components/ui";
import { useAppStore } from "@/lib/store";

export default function AdminFeeSettings() {
  const { notify } = useAppStore();
  const [fee, setFee] = useState("10");
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    notify(`Managed-fleet fee saved at ${fee}%`, "success");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-2xl">
      <h2 className="text-display-lg font-semibold tracking-tight text-ink">Fee settings</h2>
      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Managed-fleet fee</h3>
        <p className="text-caption text-body-muted mb-4">
          Default managed-fleet management fee applied to gross rental income.
        </p>
        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Fee percentage (%)"
            type="number"
            value={fee}
            onChange={(e) => setFee(e.target.value)}
          />
          <p className="text-[11px] text-body-muted">
            This applies to gross rental income for managed-fleet vehicles. Changes take effect on the next billing cycle.
          </p>
          <Button type="submit" className="w-full">
            Save fee
          </Button>
        </form>
      </div>
    </div>
  );
}
