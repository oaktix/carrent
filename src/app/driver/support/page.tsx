"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef, useState } from "react";
import { Button } from "@/components/ui";
import { Clock } from "lucide-react";
import { useAppStore } from "@/lib/store";

export default function DriverSupport() {
  const { notify } = useAppStore();
  const [submitting, setSubmitting] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      notify("Support message sent successfully", "success");
    }, 600);
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <h2 className="text-display-lg font-semibold tracking-tight text-ink">Support</h2>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Contact support</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-body font-semibold text-ink block mb-2">Subject</label>
            <input className="h-12 w-full rounded-lg border border-hairline bg-bone text-ink px-4 focus:outline-none focus:ring-2 focus:ring-amber" />
          </div>
          <div>
            <label className="text-body font-semibold text-ink block mb-2">Message</label>
            <textarea rows={4} className="w-full rounded-lg border border-hairline bg-bone text-ink px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber" />
          </div>
          <Button type="submit" loading={submitting} className="w-full">
            Send message
          </Button>
        </form>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Help centre</h3>
        <div className="space-y-3">
          {[
            "How do I apply for a vehicle?",
            "What documents are needed for verification?",
            "How are payments processed?",
            "What happens at vehicle return?",
          ].map((q, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-hairline hover:bg-bone transition-colors cursor-pointer" onClick={() => notify(`Searching: ${q}`, "info")}>
              <span className="text-body text-ink">{q}</span>
              <Clock className="w-4 h-4 text-body-muted" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
