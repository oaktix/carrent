"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { useAppStore } from "@/lib/store";
import { ProgressRing } from "@/components/dashboard-widgets";
import { SpotlightCard } from "@/components/react-bits";
import { Button } from "@/components/ui";
import { ShieldCheck, FileText, Clock, AlertCircle, Upload } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DriverVerification() {
  const contentRef = useRef<HTMLDivElement>(null);
  const { docs, submitDoc } = useAppStore();
  const [selectedDoc, setSelectedDoc] = useState("Proof of address");
  const [fileName, setFileName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useGsapReveal(contentRef, ":scope > *", []);

  const completedCount = docs.filter((d) => d.status === "approved" || d.status === "submitted").length;
  const percent = Math.round((completedCount / Math.max(docs.length, 1)) * 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      submitDoc(selectedDoc, fileName || `${selectedDoc.toLowerCase().replace(/\s+/g, "-")}.pdf`);
      setFileName("");
      setSubmitting(false);
    }, 450);
  };

  return (
    <div ref={contentRef} className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-display-lg font-semibold tracking-tight text-ink">Driver Verification</h1>
        <p className="text-caption text-body-muted">
          Submit your licence, private-hire badge, and proof of address to unlock vehicle rentals.
        </p>
      </div>

      <SpotlightCard className="p-6">
        <ProgressRing
          percent={percent}
          label={`${completedCount} of ${docs.length} documents submitted`}
          sublabel="Mandatory checks must be approved before vehicle handover."
        />
      </SpotlightCard>

      <div className="grid lg:grid-cols-12 gap-6">
        <SpotlightCard className="lg:col-span-7 p-6">
          <h2 className="text-lead font-semibold text-ink mb-4">Verification Checklist</h2>
          <div className="space-y-3">
            {docs.map((doc) => {
              const Icon =
                doc.status === "approved"
                  ? ShieldCheck
                  : doc.status === "submitted" || doc.status === "under-review"
                    ? Clock
                    : AlertCircle;
              const statusLabel =
                doc.status === "approved"
                  ? "Approved"
                  : doc.status === "submitted"
                    ? "Submitted"
                    : doc.status === "under-review"
                      ? "Under review"
                      : "Not submitted";

              return (
                <div
                  key={doc.id}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-hairline bg-bone"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={cn(
                        "w-4 h-4 shrink-0",
                        doc.status === "not-submitted" ? "text-crimson" : "text-amber"
                      )}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-body font-medium text-ink">{doc.name}</span>
                        {doc.required && (
                          <span className="px-2 py-0.5 rounded-pill bg-surface-pearl border border-hairline text-[10px] font-semibold uppercase text-ink">
                            Required
                          </span>
                        )}
                      </div>
                      {doc.fileName && (
                        <p className="text-xs text-body-muted truncate">{doc.fileName}</p>
                      )}
                    </div>
                  </div>
                  <span
                    className={cn(
                      "px-2.5 py-1 rounded-pill text-xs font-semibold shrink-0",
                      doc.status === "approved"
                        ? "bg-amber text-white"
                        : doc.status === "not-submitted"
                          ? "bg-crimson/10 text-crimson"
                          : "bg-surface-pearl border border-hairline text-ink"
                    )}
                  >
                    {statusLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </SpotlightCard>

        <SpotlightCard className="lg:col-span-5 p-6">
          <h2 className="text-lead font-semibold text-ink mb-4">Upload Document</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="doc-type" className="text-caption font-semibold text-ink">
                Document type
              </label>
              <select
                id="doc-type"
                value={selectedDoc}
                onChange={(e) => setSelectedDoc(e.target.value)}
                className="h-12 w-full rounded-lg border border-hairline-strong bg-bone text-ink px-4 text-body focus:outline-none focus:ring-2 focus:ring-amber"
              >
                {docs.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <label className="block border-2 border-dashed border-hairline-strong bg-bone rounded-xl p-6 text-center hover:border-amber transition-colors cursor-pointer">
              <Upload className="w-7 h-7 mx-auto mb-2 text-body-muted" />
              <p className="text-caption font-semibold text-ink">
                {fileName || "Tap to select PDF or photo"}
              </p>
              <p className="text-xs text-body-muted mt-1">Stored securely via signed URLs</p>
              <input
                type="file"
                accept=".pdf,image/*"
                className="sr-only"
                onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
              />
            </label>

            <Button type="submit" loading={submitting} className="w-full">
              <FileText className="w-4 h-4 mr-2" /> Submit Document
            </Button>
          </form>
        </SpotlightCard>
      </div>
    </div>
  );
}
