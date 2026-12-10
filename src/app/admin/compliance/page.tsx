"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const COMPLIANCE = [
  { id: "c1", vehicle: "2022 Toyota Prius Hybrid", doc: "Insurance", expiry: "Jun 15, 2024", status: "valid" },
  { id: "c2", vehicle: "2021 Ford Focus", doc: "MOT", expiry: "Sep 1, 2024", status: "valid" },
  { id: "c3", vehicle: "2023 Tesla Model 3", doc: "Private-hire licence", expiry: "Dec 31, 2024", status: "valid" },
  { id: "c4", vehicle: "2022 BMW 3 Series", doc: "Insurance", expiry: "Apr 10, 2024", status: "expiring_soon" },
  { id: "c5", vehicle: "2021 VW Transporter", doc: "MOT", expiry: "Feb 28, 2024", status: "expired" },
];

const STATUS_BADGE: Record<string, string> = {
  valid: "bg-emerald-500/15 text-emerald-800",
  expiring_soon: "bg-amber/15 text-ink",
  expired: "bg-crimson/10 text-crimson",
};

export default function AdminCompliance() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleViewCompliance = () => {
    notify("Opening compliance center", "info");
  };

  const handleView = (id: string) => {
    router.push(`/admin/compliance/${id}`);
    notify(`Viewing compliance record ${id}`, "info");
  };

  const handleRenew = (id: string) => {
    notify(`Sending renewal reminder for ${id}`, "success");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Compliance</h2>
        <Button onClick={handleViewCompliance}>View compliance <ChevronRight className="w-4 h-4 ml-2" /></Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-body font-semibold text-ink">Vehicle compliance records</h3>
          <span className="text-caption text-body-muted">{COMPLIANCE.length} records</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Vehicle</th>
                <th className="pb-3 font-semibold text-ink">Document</th>
                <th className="pb-3 font-semibold text-ink">Expiry</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bone/30">
              {COMPLIANCE.map((c) => (
                <tr key={c.id} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{c.vehicle}</td>
                  <td className="py-4 text-body text-ink">{c.doc}</td>
                  <td className="py-4 text-body text-ink">{c.expiry}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${STATUS_BADGE[c.status]}`}>
                      {c.status.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleView(c.id)}>
                        View <ChevronRight className="w-3 h-3 ml-1" />
                      </Button>
                      {(c.status === "expiring_soon" || c.status === "expired") && (
                        <Button variant="ghost" size="sm" onClick={() => handleRenew(c.id)}>
                          Remind
                        </Button>
                      )}
                    </div>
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
