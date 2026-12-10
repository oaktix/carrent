"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { Calendar, ChevronRight } from "lucide-react";

const APPS = [
  { driver: "Jane Smith", vehicle: "Toyota Prius Hybrid", status: "pending", date: "Mar 10" },
  { driver: "Mike Ross", vehicle: "Ford Focus", status: "under-review", date: "Mar 11" },
  { driver: "Sarah Lee", vehicle: "Tesla Model 3", status: "approved", date: "Mar 9" },
];

export default function OwnerApplications() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
          <div ref={contentRef} className="space-y-8">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Applications</h2>

        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-caption">
              <thead>
                <tr className="border-b border-hairline">
                  <th className="pb-3 font-semibold text-ink">Driver</th>
                  <th className="pb-3 font-semibold text-ink">Vehicle</th>
                  <th className="pb-3 font-semibold text-ink">Status</th>
                  <th className="pb-3 font-semibold text-ink">Date</th>
                  <th className="pb-3 font-semibold text-ink">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-bone/30">
                {APPS.map((a) => (
                  <tr key={a.driver} className="hover:bg-bone/30 transition-colors">
                    <td className="py-4 text-body text-ink">{a.driver}</td>
                    <td className="py-4 text-body text-ink">{a.vehicle}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${
                        a.status === "approved" ? "bg-amber/15 text-ink" :
                        a.status === "under-review" ? "bg-amber/15 text-ink" :
                        "bg-crimson/10 text-crimson"
                      }`}>
                        {a.status.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
                      </span>
                    </td>
                    <td className="py-4 text-body text-ink">{a.date}</td>
                    <td className="py-4">
                      <Button variant="ghost" size="sm">Review</Button>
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

