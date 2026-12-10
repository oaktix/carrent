"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef, useState } from "react";
import { Button } from "@/components/ui";
import { Clock } from "lucide-react";
import { useAppStore } from "@/lib/store";

export default function DriverMaintenance() {
  const { notify } = useAppStore();
  const [submitting, setSubmitting] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleReportIssue = () => {
    notify("Opening issue report form", "info");
  };

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      notify("Maintenance report submitted successfully", "success");
    }, 600);
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Maintenance</h2>
        <Button onClick={handleReportIssue}>Report issue</Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Open maintenance tickets</h3>
        <div className="space-y-4">
          {[
            { title: "Brake squeal", vehicle: "Toyota Prius Hybrid", status: "Reported", date: "Mar 10" },
            { title: "Tire rotation", vehicle: "Toyota Prius Hybrid", status: "Scheduled", date: "Mar 12" },
          ].map((t) => (
            <div key={t.title} className="p-4 rounded-xl border border-hairline">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-body font-semibold text-ink">{t.title}</h4>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber/15 text-ink">
                  {t.status}
                </span>
              </div>
              <p className="text-caption text-body-muted mb-2">{t.vehicle}</p>
              <div className="flex items-center gap-2">
                <Clock className="w-3 h-3 text-body-muted" />
                <span className="text-caption text-body-muted">{t.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Report a new issue</h3>
        <form onSubmit={handleSubmitReport} className="space-y-4">
          <div>
            <label className="text-body font-semibold text-ink block mb-2">Issue category</label>
            <select className="h-12 w-full rounded-lg border border-hairline bg-bone text-ink px-4 focus:outline-none focus:ring-2 focus:ring-amber">
              <option>Mechanical</option>
              <option>Body damage</option>
              <option>Interior</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="text-body font-semibold text-ink block mb-2">Description</label>
            <textarea rows={3} className="w-full rounded-lg border border-hairline bg-bone text-ink px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber" />
          </div>
          <div>
            <label className="text-body font-semibold text-ink block mb-2">Urgency</label>
            <select className="h-12 w-full rounded-lg border border-hairline bg-bone text-ink px-4 focus:outline-none focus:ring-2 focus:ring-amber">
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Emergency</option>
            </select>
          </div>
          <Button type="submit" loading={submitting} className="w-full">
            Submit report
          </Button>
        </form>
      </div>
    </div>
  );
}
