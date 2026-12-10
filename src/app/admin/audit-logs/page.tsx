"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const LOGS = [
  { id: "al1", actor: "Emma Wilson", action: "Updated fee settings", target: "Managed-fleet fee", time: "2 hours ago" },
  { id: "al2", actor: "Admin System", action: "Suspended user", target: "Mike Ross (u3)", time: "5 hours ago" },
  { id: "al3", actor: "Emma Wilson", action: "Approved rental application", target: "Jane Smith — Toyota Prius Hybrid", time: "1 day ago" },
  { id: "al4", actor: "Admin System", action: "Processed payout", target: "Alex Fleet — £2,160", time: "2 days ago" },
  { id: "al5", actor: "Admin System", action: "Published vehicle listing", target: "2023 Tesla Model 3", time: "3 days ago" },
];

export default function AdminAuditLogs() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleExportLogs = () => {
    notify("Exporting audit logs to CSV", "success");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Audit logs</h2>
        <Button onClick={handleExportLogs}>Export logs <ChevronRight className="w-4 h-4 ml-2" /></Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-body font-semibold text-ink">Platform audit trail</h3>
          <span className="text-caption text-body-muted">{LOGS.length} events</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">Actor</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
                <th className="pb-3 font-semibold text-ink">Target</th>
                <th className="pb-3 font-semibold text-ink">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bone/30">
              {LOGS.map((l) => (
                <tr key={l.id} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{l.actor}</td>
                  <td className="py-4 text-body text-ink">{l.action}</td>
                  <td className="py-4 text-body text-ink">{l.target}</td>
                  <td className="py-4 text-body text-ink">{l.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
