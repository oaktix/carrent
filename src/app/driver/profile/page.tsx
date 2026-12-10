"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef, useState } from "react";
import { Skeleton, SkeletonCard, EmptyState, ErrorState, Button } from "@/components/ui";
import { User, Mail, Phone, MapPin, ShieldCheck, Edit } from "lucide-react";

export default function DriverProfile() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useGsapReveal(contentRef, ":scope > *", []);

  function contentRefPlaceholder() {}

  return (
          <div ref={contentRef} className="space-y-8">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Profile</h2>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-amber/15 text-ink flex items-center justify-center mb-4">
                  <User className="w-10 h-10" />
                </div>
                <h3 className="text-body font-semibold text-ink">Jane Smith</h3>
                <p className="text-caption text-body-muted">Driver &bull; Verified</p>
                <Button variant="ghost" size="sm" className="mt-4 w-full">
                  <Edit className="w-4 h-4 mr-2" /> Edit profile
                </Button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
              <h3 className="text-body font-semibold text-ink mb-4">Contact information</h3>
              <div className="space-y-4">
                <ContactRow icon={<Mail className="w-4 h-4 text-body-muted" />} label="Email" value="jane@example.com" />
                <ContactRow icon={<Phone className="w-4 h-4 text-body-muted" />} label="Phone" value="+44 7xxx xxx xxx" />
                <ContactRow icon={<MapPin className="w-4 h-4 text-body-muted" />} label="Address" value="Glasgow, Scotland" />
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
          <h3 className="text-body font-semibold text-ink mb-4">Account</h3>
          <div className="space-y-4">
            <AccountRow label="Email verified" value="Yes" icon={<ShieldCheck className="w-4 h-4 text-amber" />} />
            <AccountRow label="Role" value="Driver" icon={<User className="w-4 h-4 text-body-muted" />} />
          </div>
        </div>
      </div>
  );
}

function ContactRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 p-3 rounded-lg border border-hairline">
      <div className="w-8 h-8 rounded-lg bg-bone flex items-center justify-center">{icon}</div>
      <div>
        <p className="text-[11px] text-body-muted uppercase tracking-wider">{label}</p>
        <p className="text-body text-ink">{value}</p>
      </div>
    </div>
  );
}

function AccountRow({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg border border-hairline">
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-body text-ink">{label}</span>
      </div>
      <span className="text-caption font-semibold text-amber">{value}</span>
    </div>
  );
}

