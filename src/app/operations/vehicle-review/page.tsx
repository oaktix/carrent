"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { useAppStore } from "@/lib/store";

const VEHICLES = [
  { vehicle: "Toyota Prius Hybrid", owner: "Alex Fleet", status: "pending" },
  { vehicle: "Ford Focus", owner: "Alex Fleet", status: "approved" },
];

const STATUS_BADGE: Record<string, string> = {
  approved: "bg-amber/15 text-ink",
  pending: "bg-surface-pearl border border-hairline text-ink",
};

export default function OperationsVehicleReview() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleReview = (vehicle: string) => {
    router.push(`/operations/vehicle-review/${vehicle.toLowerCase().replace(/\s+/g, "-")}`);
    notify(`Reviewing ${vehicle}`, "info");
  };

  const handleApprove = (vehicle: string) => {
    notify(`${vehicle} approved for listing`, "success");
  };

  const handleReject = (vehicle: string) => {
    notify(`${vehicle} rejected`, "error");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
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
              {VEHICLES.map((v) => (
                <tr key={v.vehicle} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{v.vehicle}</td>
                  <td className="py-4 text-body text-ink">{v.owner}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${STATUS_BADGE[v.status]}`}>
                      {v.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleReview(v.vehicle)}>
                        Review
                      </Button>
                      {v.status === "pending" ? (
                        <>
                          <Button variant="ghost" size="sm" onClick={() => handleApprove(v.vehicle)}>
                            Approve
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleReject(v.vehicle)}>
                            Reject
                          </Button>
                        </>
                      ) : (
                        <Button variant="ghost" size="sm" disabled>Reviewed</Button>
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
