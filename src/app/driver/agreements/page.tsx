"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { FileText } from "lucide-react";
import { useAppStore } from "@/lib/store";

export default function DriverAgreements() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleViewAll = () => {
    notify("Opening all agreements", "info");
  };

  const handleDownload = () => {
    notify("Downloading rental agreement PDF", "success");
  };

  const handleViewTerms = () => {
    notify("Opening rental terms", "info");
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Agreements</h2>
        <Button onClick={handleViewAll}>View all</Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Active rental agreement</h3>
        <div className="p-4 rounded-xl border border-hairline bg-surface-pearl/50">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-body-muted" />
            <span className="text-body text-ink">Toyota Prius Hybrid - Rental Agreement</span>
          </div>
          <p className="text-caption text-body-muted mt-2">Version 1.2 &bull; Signed Mar 1, 2024</p>
        </div>
        <div className="mt-4 flex gap-3">
          <Button className="flex-1" onClick={handleDownload}>Download PDF</Button>
          <Button variant="ghost" className="flex-1" onClick={handleViewTerms}>View terms</Button>
        </div>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Agreement history</h3>
        <div className="space-y-3">
          {[
            { vehicle: "Toyota Prius Hybrid", date: "Mar 1, 2024", status: "Active" },
            { vehicle: "Ford Focus", date: "Jan 15, 2024", status: "Completed" },
          ].map((a) => (
            <div key={a.vehicle} className="flex items-center justify-between p-3 rounded-lg border border-hairline">
              <span className="text-body text-ink">{a.vehicle}</span>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-body-muted">{a.date}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                  a.status === "Active" ? "bg-amber/15 text-ink" : "bg-crimson/10 text-crimson"
                }`}>
                  {a.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
