"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { PublicShell } from "@/components/navigation";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Who can rent a vehicle through Carrent?",
    a: "Private-hire and ride-hailing drivers with a valid UK driving licence. You'll need to complete verification before your first rental is approved.",
  },
  {
    q: "What documents do I need to submit?",
    a: "Driving licence, private-hire badge (where applicable), proof of address and any documents required for your target operating area.",
  },
  {
    q: "How are payments handled?",
    a: "All rental charges and security deposits are processed securely through Stripe. We never store your card details.",
  },
  {
    q: "What is the security deposit for?",
    a: "A refundable deposit held during your rental to cover potential damage or excess charges, settled at return inspection.",
  },
  {
    q: "Can owners choose managed-fleet mode?",
    a: "Yes. Owners can opt for self-managed or managed-fleet, where our operations team handles handovers, inspections and maintenance.",
  },
  {
    q: "What happens at vehicle return?",
    a: "A return inspection compares condition to the handover record. Any deposit deductions are documented and you're notified.",
  },
  {
    q: "Is Carrent available across the UK?",
    a: "We're UK and Scotland-first, expanding across the UK. Availability depends on your operating area.",
  },
];

export default function FAQs() {
  return (
    <PublicShell>
      <div className="bg-bone text-ink py-12 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-hero-display text-ink mb-4">Frequently asked questions</h1>
            <p className="text-lead text-body-muted">
              Everything you need to know about renting and listing on Carrent.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <FaqItem key={i} faq={faq} />
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-surface-tile-1 text-white p-8 lg:p-12 text-center">
            <h2 className="text-display-lg text-white mb-4">Still need help?</h2>
            <p className="text-body text-white/75 mb-8 max-w-xl mx-auto">
              Contact our support team and we&rsquo;ll get back to you within 1 business day.
            </p>
            <Link href="/contact">
              <Button size="lg">Contact Support</Button>
            </Link>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}

function FaqItem({ faq }: { faq: { q: string; a: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-hairline bg-surface-pearl overflow-hidden transition-colors">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer hover:bg-canvas-parchment/40 transition-colors"
        aria-expanded={open}
      >
        <span className="text-body font-semibold text-ink">{faq.q}</span>
        <ChevronDown
          className={cn(
            "w-5 h-5 text-body-muted shrink-0 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>
      {open && (
        <div className="px-6 py-4 border-t border-hairline bg-bone/60">
          <p className="text-caption text-body-muted">{faq.a}</p>
        </div>
      )}
    </div>
  );
}
