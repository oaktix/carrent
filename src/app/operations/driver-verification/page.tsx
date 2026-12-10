"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { User, Shield, ChevronRight } from "lucide-react";

export default function OperationsDriverVerification() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
          <div ref={contentRef} className="space-y-8 max-w-3xl">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Driver verification</h2>

        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-caption">
              <thead>
                <tr className="border-b border-hairline">
                  <th className="pb-3 font-semibold text-ink">Driver</th>
                  <th className="pb-3 font-semibold text-ink">Document</th>
                  <th className="pb-3 font-semibold text-ink">Status</th>
                  <th className="pb-3 font-semibold text-ink">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-bone/30">
                {[
                  { driver: "Jane Smith", doc: "Driving licence", status: "submitted" },
                  { driver: "Mike Ross", doc: "Private-hire badge", status: "under-review" },
                  { driver: "Sarah Lee", doc: "Proof of address", status: "not-submitted" },
                ].map((d) => (
                  <tr key={d.driver} className="hover:bg-bone/30 transition-colors">
                    <td className="py-4 text-body text-ink">{d.driver}</td>
                    <td className="py-4 text-body text-ink">{d.doc}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${
                        d.status === "submitted" ? "bg-amber/15 text-ink" :
                        d.status === "under-review" ? "bg-amber/15 text-ink" :
                        "bg-crimson/10 text-crimson"
                      }`}>
                        {d.status.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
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

