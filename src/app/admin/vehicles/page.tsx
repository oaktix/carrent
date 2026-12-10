"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const VEHICLES = [
  { id: "v1", make: "Toyota", model: "Prius Hybrid", year: 2022, reg: "SG22 KLM", owner: "Alex Fleet", status: "published", rate: "£280/wk" },
  { id: "v2", make: "Ford", model: "Focus", year: 2021, reg: "AB21 FOC", owner: "Alex Fleet", status: "pending", rate: "£220/wk" },
  { id: "v3", make: "Tesla", model: "Model 3", year: 2023, reg: "AB23 EVX", owner: "Sarah Lee", status: "published", rate: "£350/wk" },
  { id: "v4", make: "Volkswagen", model: "Transporter", year: 2021, reg: "DD21 VAN", owner: "Sarah Lee", status: "draft", rate: "£310/wk" },
  { id: "v5", make: "BMW", model: "3 Series", year: 2022, reg: "SG22 BMW", owner: "Alex Fleet", status: "paused", rate: "£320/wk" },
];

const STATUS_BADGE: Record<string, string> = {
  published: "bg-amber/15 text-ink",
  pending: "bg-surface-pearl border border-hairline text-ink",
  draft: "bg-surface-pearl border border-hairline text-ink",
  paused: "bg-crimson/10 text-crimson",
};

export default function AdminVehicles() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleRegister = () => {
    router.push("/admin/vehicles/new");
    notify("Opening vehicle registration", "info");
  };

  const handleReview = (id: string) => {
    router.push(`/admin/vehicles/${id}`);
    notify(`Reviewing vehicle ${id}`, "info");
  };

  const handleToggleStatus = (v: typeof VEHICLES[0]) => {
    const order: Record<string, string> = { draft: "pending", pending: "published", published: "paused", paused: "draft" };
    notify(`Vehicle ${v.make} ${v.model} set to ${order[v.status]}`, "success");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Vehicles</h2>
        <Button onClick={handleRegister}>Register vehicle <ChevronRight className="w-4 h-4 ml-2" /></Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-body font-semibold text-ink">Vehicle registry</h3>
          <span className="text-caption text-body-muted">{VEHICLES.length} vehicles</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Vehicle</th>
                <th className="pb-3 font-semibold text-ink">Registration</th>
                <th className="pb-3 font-semibold text-ink">Owner</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Rate</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bone/30">
              {VEHICLES.map((v) => (
                <tr key={v.id} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">
                    {v.year} {v.make} {v.model}
                  </td>
                  <td className="py-4 text-body text-ink">{v.reg}</td>
                  <td className="py-4 text-body text-ink">{v.owner}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${STATUS_BADGE[v.status]}`}>
                      {v.status}
                    </span>
                  </td>
                  <td className="py-4 text-body text-ink">{v.rate}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleReview(v.id)}>
                        Review <ChevronRight className="w-3 h-3 ml-1" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleStatus(v)}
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
