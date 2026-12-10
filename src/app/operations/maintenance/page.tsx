"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const JOBS = [
  { id: "m1", title: "Brake inspection", vehicle: "2022 Toyota Prius Hybrid", status: "Scheduled", date: "Mar 12, 2024", urgency: "Medium" },
  { id: "m2", title: "Oil change", vehicle: "2021 Ford Focus", status: "In Progress", date: "Mar 10, 2024", urgency: "Low" },
  { id: "m3", title: "Tyre replacement", vehicle: "2023 Tesla Model 3", status: "Reported", date: "Mar 14, 2024", urgency: "High" },
  { id: "m4", title: "Windscreen repair", vehicle: "2022 BMW 3 Series", status: "Awaiting parts", date: "Mar 15, 2024", urgency: "Medium" },
];

const STATUS_BADGE: Record<string, string> = {
  Scheduled: "bg-amber/15 text-ink",
  "In Progress": "bg-surface-pearl border border-hairline text-ink",
  Reported: "bg-amber/15 text-ink",
  "Awaiting parts": "bg-surface-pearl border border-hairline text-ink",
  Completed: "bg-emerald-500/15 text-emerald-800",
  Rejected: "bg-crimson/10 text-crimson",
};

export default function OperationsMaintenance() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleViewJobs = () => {
    notify("Opening maintenance board", "info");
  };

  const handleView = (id: string) => {
    router.push(`/operations/maintenance/${id}`);
    notify(`Viewing job ${id}`, "info");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Maintenance</h2>
        <Button onClick={handleViewJobs}>View jobs <ChevronRight className="w-4 h-4 ml-2" /></Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-body font-semibold text-ink">Open maintenance jobs</h3>
          <span className="text-caption text-body-muted">{JOBS.length} jobs</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Job</th>
                <th className="pb-3 font-semibold text-ink">Vehicle</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Date</th>
                <th className="pb-3 font-semibold text-ink">Urgency</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bone/30">
              {JOBS.map((j) => (
                <tr key={j.id} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{j.title}</td>
                  <td className="py-4 text-body text-ink">{j.vehicle}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${STATUS_BADGE[j.status]}`}>
                      {j.status}
                    </span>
                  </td>
                  <td className="py-4 text-body text-ink">{j.date}</td>
                  <td className="py-4 text-body text-ink">{j.urgency}</td>
                  <td className="py-4">
                    <Button variant="ghost" size="sm" onClick={() => handleView(j.id)}>
                      View <ChevronRight className="w-3 h-3 ml-1" />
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
