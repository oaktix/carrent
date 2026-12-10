"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const APPLICATIONS = [
  { id: "a1", driver: "Jane Smith", vehicle: "2022 Toyota Prius Hybrid", status: "pending", rate: "£280/wk", term: "4 weeks", date: "Mar 10, 2024" },
  { id: "a2", driver: "Mike Ross", vehicle: "2021 Ford Focus", status: "under-review", rate: "£220/wk", term: "12 weeks", date: "Mar 11, 2024" },
  { id: "a3", driver: "Sarah Lee", vehicle: "2023 Tesla Model 3", status: "approved", rate: "£350/wk", term: "8 weeks", date: "Mar 9, 2024" },
  { id: "a4", driver: "David Clark", vehicle: "2022 BMW 3 Series", status: "rejected", rate: "£320/wk", term: "4 weeks", date: "Mar 5, 2024" },
  { id: "a5", driver: "Emma Wilson", vehicle: "2021 VW Transporter", status: "pending", rate: "£310/wk", term: "6 weeks", date: "Mar 12, 2024" },
];

const STATUS_BADGE: Record<string, string> = {
  pending: "bg-surface-pearl border border-hairline text-ink",
  "under-review": "bg-amber/15 text-ink",
  approved: "bg-emerald-500/15 text-emerald-800",
  rejected: "bg-crimson/10 text-crimson",
};

export default function AdminApplications() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleReviewAll = () => {
    notify("Opening application review queue", "info");
  };

  const handleReview = (id: string) => {
    router.push(`/admin/applications/${id}`);
    notify(`Reviewing application ${id}`, "info");
  };

  const handleApprove = (id: string) => {
    notify(`Application ${id} approved`, "success");
  };

  const handleReject = (id: string) => {
    notify(`Application ${id} rejected`, "error");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Applications</h2>
        <Button onClick={handleReviewAll}>Review all <ChevronRight className="w-4 h-4 ml-2" /></Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-body font-semibold text-ink">Rental applications</h3>
          <span className="text-caption text-body-muted">{APPLICATIONS.length} applications</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Driver</th>
                <th className="pb-3 font-semibold text-ink">Vehicle</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Rate</th>
                <th className="pb-3 font-semibold text-ink">Term</th>
                <th className="pb-3 font-semibold text-ink">Date</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bone/30">
              {APPLICATIONS.map((a) => (
                <tr key={a.id} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{a.driver}</td>
                  <td className="py-4 text-body text-ink">{a.vehicle}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${STATUS_BADGE[a.status]}`}>
                      {a.status.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                    </span>
                  </td>
                  <td className="py-4 text-body text-ink">{a.rate}</td>
                  <td className="py-4 text-body text-ink">{a.term}</td>
                  <td className="py-4 text-body text-ink">{a.date}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      {a.status === "pending" || a.status === "under-review" ? (
                        <>
                          <Button variant="ghost" size="sm" onClick={() => handleApprove(a.id)}>
                            Approve
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleReject(a.id)}>
                            Reject
                          </Button>
                        </>
                      ) : (
                        <Button variant="ghost" size="sm" onClick={() => handleReview(a.id)}>
                          View <ChevronRight className="w-3 h-3 ml-1" />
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
