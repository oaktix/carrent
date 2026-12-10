"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { useAppStore } from "@/lib/store";

const DOCS = [
  { doc: "Insurance", expiry: "Jun 15, 2024", status: "valid" },
  { doc: "MOT", expiry: "Sep 1, 2024", status: "valid" },
  { doc: "Private-hire licence", expiry: "Dec 31, 2024", status: "valid" },
];

const STATUS_BADGE: Record<string, string> = {
  valid: "bg-emerald-500/15 text-emerald-800",
  expiring_soon: "bg-amber/15 text-ink",
  expired: "bg-crimson/10 text-crimson",
};

export default function OwnerCompliance() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleUpload = (doc: string) => {
    notify(`Uploading new ${doc}`, "info");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-2xl">
      <h2 className="text-display-lg font-semibold tracking-tight text-ink">Compliance</h2>
      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Vehicle documents</h3>
        <div className="space-y-4">
          {DOCS.map((d) => (
            <div key={d.doc} className="flex items-center justify-between p-3 rounded-lg border border-hairline">
              <div>
                <span className="text-body text-ink">{d.doc}</span>
                <p className="text-caption text-body-muted">Expires {d.expiry}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${STATUS_BADGE[d.status]}`}>
                  {d.status}
                </span>
                <Button variant="ghost" size="sm" onClick={() => handleUpload(d.doc)}>
                  Upload
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

