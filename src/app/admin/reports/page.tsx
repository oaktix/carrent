"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { useAppStore } from "@/lib/store";

export default function AdminReports() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleExport = (type: string) => {
    notify(`Exporting ${type} report to CSV`, "success");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-2xl">
      <h2 className="text-display-lg font-semibold tracking-tight text-ink">Reports</h2>
      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Operational reporting</h3>
        <div className="space-y-3 mt-4">
          <Button onClick={() => handleExport("rental")} className="w-full">
            Export rental report
          </Button>
          <Button variant="ghost" onClick={() => handleExport("payment")} className="w-full">
            Export payment report
          </Button>
          <Button variant="ghost" onClick={() => handleExport("vehicle")} className="w-full">
            Export vehicle report
          </Button>
          <Button variant="ghost" onClick={() => handleExport("user")} className="w-full">
            Export user report
          </Button>
          <Button variant="ghost" onClick={() => handleExport("dispute")} className="w-full">
            Export dispute report
          </Button>
        </div>
      </div>
    </div>
  );
}
