"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const LISTINGS = [
  { id: "l1", title: "2022 Toyota Prius Hybrid — Glasgow", vehicle: "Toyota Prius Hybrid", status: "published", price: "£280/wk", mode: "Managed Fleet" },
  { id: "l2", title: "2021 Ford Focus — Edinburgh", vehicle: "Ford Focus", status: "pending", price: "£220/wk", mode: "Self-Managed" },
  { id: "l3", title: "2023 Tesla Model 3 — Aberdeen", vehicle: "Tesla Model 3", status: "published", price: "£350/wk", mode: "Managed Fleet" },
  { id: "l4", title: "2022 BMW 3 Series — Glasgow", vehicle: "BMW 3 Series", status: "draft", price: "£320/wk", mode: "Self-Managed" },
  { id: "l5", title: "2021 VW Transporter — Dundee", vehicle: "VW Transporter", status: "paused", price: "£310/wk", mode: "Managed Fleet" },
];

const STATUS_BADGE: Record<string, string> = {
  published: "bg-amber/15 text-ink",
  pending: "bg-surface-pearl border border-hairline text-ink",
  draft: "bg-surface-pearl border border-hairline text-ink",
  paused: "bg-crimson/10 text-crimson",
};

export default function AdminListings() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleManage = () => {
    notify("Opening listing management", "info");
  };

  const handleReview = (id: string) => {
    router.push(`/admin/listings/${id}`);
    notify(`Reviewing listing ${id}`, "info");
  };

  const handleToggleStatus = (l: typeof LISTINGS[0]) => {
    const order: Record<string, string> = { draft: "pending", pending: "published", published: "paused", paused: "draft" };
    notify(`Listing ${l.title} set to ${order[l.status]}`, "success");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Listings</h2>
        <Button onClick={handleManage}>Manage listings <ChevronRight className="w-4 h-4 ml-2" /></Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-body font-semibold text-ink">Marketplace listings</h3>
          <span className="text-caption text-body-muted">{LISTINGS.length} listings</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Listing</th>
                <th className="pb-3 font-semibold text-ink">Vehicle</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Price</th>
                <th className="pb-3 font-semibold text-ink">Mode</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bone/30">
              {LISTINGS.map((l) => (
                <tr key={l.id} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{l.title}</td>
                  <td className="py-4 text-body text-ink">{l.vehicle}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${STATUS_BADGE[l.status]}`}>
                      {l.status}
                    </span>
                  </td>
                  <td className="py-4 text-body text-ink">{l.price}</td>
                  <td className="py-4 text-body text-ink">{l.mode}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleReview(l.id)}>
                        Review <ChevronRight className="w-3 h-3 ml-1" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleStatus(l)}
                        className="text-xs px-2 py-1"
                      >
                        Change status
                      </Button>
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
