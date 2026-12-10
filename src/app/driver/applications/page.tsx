"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const APPS = [
  { id: "a1", vehicle: "Toyota Prius Hybrid", status: "approved", date: "Mar 10, 2024" },
  { id: "a2", vehicle: "Ford Focus", status: "under-review", date: "Mar 12, 2024" },
  { id: "a3", vehicle: "Tesla Model 3", status: "rejected", date: "Mar 8, 2024" },
];

export default function DriverApplications() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleApply = () => {
    notify("Opening vehicle browse", "info");
  };

  const handleDetails = (id: string) => {
    notify(`Viewing application ${id}`, "info");
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-display-lg font-semibold tracking-tight text-ink">Applications</h2>
          <p className="text-caption text-body-muted">Track your rental applications.</p>
        </div>
        <Link href="/browse">
          <Button onClick={handleApply}>Apply for vehicle <ChevronRight className="w-4 h-4 ml-2" /></Button>
        </Link>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Vehicle</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Date</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bone/30">
              {APPS.map((app) => (
                <tr key={app.id} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{app.vehicle}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${
                      app.status === "approved" ? "bg-amber/15 text-ink" :
                      app.status === "under-review" ? "bg-amber/15 text-ink" :
                      "bg-crimson/10 text-crimson"
                    }`}>
                      {app.status.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                  </td>
                  <td className="py-4 text-body text-ink">{app.date}</td>
                  <td className="py-4">
                    <Button variant="ghost" size="sm" onClick={() => handleDetails(app.id)}>
                      Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
