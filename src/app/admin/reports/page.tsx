"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";

export default function AdminReports() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
          <div ref={contentRef} className="space-y-8 max-w-2xl">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Reports</h2>
        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <p className="text-body text-body-muted">Operational reporting and CSV exports.</p>
          <div className="space-y-3 mt-4">
            <Button className="w-full">Export rental report</Button>
            <Button variant="ghost" className="w-full">Export payment report</Button>
            <Button variant="ghost" className="w-full">Export vehicle report</Button>
          </div>
        </div>
      </div>
  );
}
