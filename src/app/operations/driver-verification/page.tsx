"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { useAppStore } from "@/lib/store";

const VERIFICATIONS = [
  { driver: "Jane Smith", doc: "Driving licence", status: "submitted" },
  { driver: "Mike Ross", doc: "Private-hire badge", status: "under-review" },
  { driver: "Sarah Lee", doc: "Proof of address", status: "not-submitted" },
];

const STATUS_BADGE: Record<string, string> = {
  submitted: "bg-amber/15 text-ink",
  "under-review": "bg-amber/15 text-ink",
  "not-submitted": "bg-crimson/10 text-crimson",
};

export default function OperationsDriverVerification() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleReview = (driver: string) => {
    router.push(`/operations/driver-verification/${driver.toLowerCase().replace(/\s+/g, "-")}`);
    notify(`Reviewing documents for ${driver}`, "info");
  };

  const handleApprove = (driver: string) => {
    notify(`${driver}'s documents approved`, "success");
  };

  const handleReject = (driver: string) => {
    notify(`${driver}'s documents rejected`, "error");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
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
              {VERIFICATIONS.map((d) => (
                <tr key={d.driver} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{d.driver}</td>
                  <td className="py-4 text-body text-ink">{d.doc}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${STATUS_BADGE[d.status]}`}>
                      {d.status.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleReview(d.driver)}>
                        Review
                      </Button>
                      {d.status === "submitted" || d.status === "under-review" ? (
                        <>
                          <Button variant="ghost" size="sm" onClick={() => handleApprove(d.driver)}>
                            Approve
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleReject(d.driver)}>
                            Reject
                          </Button>
                        </>
                      ) : (
                        <Button variant="ghost" size="sm" disabled>No action</Button>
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
