"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { Car, ChevronRight } from "lucide-react";

export default function OperationsVehicleReview() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
          <div ref={contentRef} className="space-y-8 max-w-3xl">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Vehicle review</h2>

        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-caption">
              <thead>
                <tr className="border-b border-hairline">
                  <th className="pb-3 font-semibold text-ink">Vehicle</th>
                  <th className="pb-3 font-semibold text-ink">Owner</th>
                  <th className="pb-3 font-semibold text-ink">Status</th>
                  <th className="pb-3 font-semibold text-ink">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-bone/30">
                {[
                  { vehicle: "Toyota Prius Hybrid", owner: "Alex Fleet", status: "pending" },
                  { vehicle: "Ford Focus", owner: "Alex Fleet", status: "approved" },
                ].map((v) => (
                  <tr key={v.vehicle} className="hover:bg-bone/30 transition-colors">
                    <td className="py-4 text-body text-ink">{v.vehicle}</td>
                    <td className="py-4 text-body text-ink">{v.owner}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${
                        v.status === "approved" ? "bg-amber/15 text-ink" :
                        "bg-crimson/10 text-crimson"
                      }`}>
                        {v.status}
                      </span>
                    </td>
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

