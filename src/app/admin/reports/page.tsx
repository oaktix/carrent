"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { Download, BarChart3 } from "lucide-react";
import { useAppStore } from "@/lib/store";

const REPORTS = [
  { id: "rep-1", title: "Weekly Stripe Revenue & Payouts", period: "Dec 1 – Dec 10, 2026", rows: "42 transactions", csv: "date,type,amount,status\n2026-12-10,rental,280,succeeded\n2026-12-09,rental,350,succeeded\n" },
  { id: "rep-2", title: "Fleet Utilisation & Compliance", period: "Q4 2026", rows: "340 vehicles", csv: "vehicle,city,mode,status\nToyota Prius Hybrid,Glasgow,Managed Fleet,Active\nTesla Model 3,Aberdeen,Managed Fleet,Active\n" },
  { id: "rep-3", title: "Security Deposits Ledger", period: "Active Held", rows: "18 deposits", csv: "driver,vehicle,amount,status\nJane Smith,Toyota Prius Hybrid,500,held\nCallum Fraser,Ford Focus,400,held\n" },
];

export default function AdminReports() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState<(typeof REPORTS)[number] | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const exportCsv = (rep: (typeof REPORTS)[number]) => {
    const blob = new Blob([rep.csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${rep.id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify(`Exported ${rep.title} (.csv)`);
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-4xl">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Reports</h2>
        <p className="text-caption text-body-muted">Preview and export operational and financial CSV reports.</p>
      </div>

      <div className="space-y-4">
        {REPORTS.map((r) => (
          <div key={r.id} className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-bone border border-hairline flex items-center justify-center shrink-0">
                <BarChart3 className="w-5 h-5 text-ink" />
              </div>
              <div>
                <h3 className="text-body font-semibold text-ink">{r.title}</h3>
                <p className="text-caption text-body-muted">{r.period} &bull; {r.rows}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => setPreview(r)}>Preview</Button>
              <Button size="sm" onClick={() => exportCsv(r)}>
                <Download className="w-4 h-4 mr-1.5" /> Export CSV
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!preview} onClose={() => setPreview(null)} title={preview ? preview.title : "Report Preview"}>
        {preview && (
          <div className="space-y-4">
            <pre className="p-4 rounded-xl bg-bone border border-hairline text-xs font-mono text-ink overflow-x-auto">
              {preview.csv}
            </pre>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setPreview(null)}>Close</Button>
              <Button onClick={() => exportCsv(preview)}>Download CSV</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
