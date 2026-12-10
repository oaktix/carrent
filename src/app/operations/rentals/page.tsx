"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { CreditCard, Car, ChevronRight } from "lucide-react";

export default function OperationsRentals() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
          <div ref={contentRef} className="space-y-8 max-w-3xl">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Rentals</h2>
        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <p className="text-body text-body-muted">Rental oversight and management coming soon.</p>
          <Button className="mt-4">View all rentals</Button>
        </div>
      </div>
  );
}

