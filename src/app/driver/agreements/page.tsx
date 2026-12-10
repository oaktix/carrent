"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { FileText, CheckCircle2, Download } from "lucide-react";
import { useAppStore } from "@/lib/store";

const INITIAL_AGREEMENTS = [
  {
    id: "ag-1",
    vehicle: "2022 Toyota Prius Hybrid",
    owner: "Charles Mae Fleet Ltd",
    rate: "£280/week",
    deposit: "£500",
    startDate: "Dec 1, 2026",
    status: "Active",
    signedAt: "Nov 30, 2026 • 14:22",
  },
  {
    id: "ag-2",
    vehicle: "2023 Tesla Model 3",
    owner: "Clyde EV Rentals",
    rate: "£350/week",
    deposit: "£650",
    startDate: "Dec 15, 2026",
    status: "Pending Signature",
    signedAt: null as string | null,
  },
];

export default function DriverAgreements() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [agreements, setAgreements] = useState(INITIAL_AGREEMENTS);
  const [selected, setSelected] = useState<(typeof INITIAL_AGREEMENTS)[number] | null>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleSign = (id: string) => {
    const now = "Dec 10, 2026 • Just now";
    setAgreements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "Active", signedAt: now } : a))
    );
    setSelected((prev) => (prev && prev.id === id ? { ...prev, status: "Active", signedAt: now } : prev));
    notify("Rental agreement signed and recorded");
  };

  const handleDownload = (vehicle: string) => {
    const blob = new Blob([`Carrent Rental Agreement\nVehicle: ${vehicle}\nStatus: Verified\n`], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${vehicle.toLowerCase().replace(/\s+/g, "-")}-agreement.txt`;
    a.click();
    URL.revokeObjectURL(url);
    notify(`Downloaded agreement for ${vehicle}`);
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-4xl">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Agreements</h2>
        <p className="text-caption text-body-muted">Review, sign, and download your rental agreements.</p>
      </div>

      <div className="space-y-4">
        {agreements.map((a) => (
          <div
            key={a.id}
            className="rounded-2xl border border-hairline bg-surface-pearl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-bone border border-hairline flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-ink" />
              </div>
              <div>
                <h3 className="text-body font-semibold text-ink">{a.vehicle}</h3>
                <p className="text-caption text-body-muted">
                  {a.owner} &bull; {a.rate} &bull; Deposit {a.deposit}
                </p>
                <p className="text-xs text-body-muted mt-1">
                  {a.signedAt ? `Signed ${a.signedAt}` : `Starts ${a.startDate} • Awaiting signature`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span
                className={`px-2.5 py-1 rounded-pill text-xs font-semibold ${
                  a.status === "Active" ? "bg-amber text-white" : "bg-amber/15 text-ink"
                }`}
              >
                {a.status}
              </span>
              <Button size="sm" variant={a.status === "Active" ? "ghost" : "primary"} onClick={() => setSelected(a)}>
                {a.status === "Active" ? "View" : "Review & Sign"}
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Rental Agreement">
        {selected && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-bone border border-hairline space-y-2 text-caption">
              <p><span className="text-body-muted">Vehicle:</span> <strong className="text-ink">{selected.vehicle}</strong></p>
              <p><span className="text-body-muted">Operator / Owner:</span> <strong className="text-ink">{selected.owner}</strong></p>
              <p><span className="text-body-muted">Weekly Rate:</span> <strong className="text-ink">{selected.rate}</strong></p>
              <p><span className="text-body-muted">Security Deposit:</span> <strong className="text-ink">{selected.deposit}</strong> (held via Stripe)</p>
              <p><span className="text-body-muted">Start Date:</span> <strong className="text-ink">{selected.startDate}</strong></p>
            </div>
            <div className="p-3.5 rounded-xl bg-bone border border-hairline text-xs text-body-muted leading-relaxed">
              The driver agrees to maintain valid UK private-hire licensing and insurance compliance, complete digital
              handover and return inspections, and settle weekly rental charges on schedule.
            </div>
            <div className="flex flex-wrap justify-end gap-2.5 pt-2">
              <Button variant="ghost" size="sm" onClick={() => handleDownload(selected.vehicle)}>
                <Download className="w-4 h-4 mr-1.5" /> Download
              </Button>
              {selected.status !== "Active" ? (
                <Button size="sm" onClick={() => handleSign(selected.id)}>
                  <CheckCircle2 className="w-4 h-4 mr-1.5" /> Accept &amp; Sign
                </Button>
              ) : (
                <Button variant="ghost" size="sm" onClick={() => setSelected(null)}>
                  Close
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
