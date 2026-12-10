"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef, useState } from "react";
import { Button, Input } from "@/components/ui";
import { Settings } from "lucide-react";
import { useAppStore } from "@/lib/store";

export default function OwnerSettings() {
  const { notify } = useAppStore();
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    notify("Settings saved successfully", "success");
  };

  const handleConnectStripe = () => {
    notify("Opening Stripe Connect", "info");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-2xl">
      <h2 className="text-display-lg font-semibold tracking-tight text-ink">Settings</h2>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Account</h3>
        <form onSubmit={handleSave} className="space-y-4">
          <Input label="Business name" placeholder="Alex's Fleet" defaultValue="Alex's Fleet" />
          <Input label="Contact email" placeholder="alex@example.com" type="email" defaultValue="alex@example.com" />
          <Input label="Phone" placeholder="+44 7xxx xxx xxx" type="tel" defaultValue="+44 7xxx xxx xxx" />
          <Button type="submit" className="w-full">Save changes</Button>
        </form>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Payout details</h3>
        <p className="text-caption text-body-muted mb-4">Payouts are processed through Stripe Connect.</p>
        <Button variant="ghost" className="w-full" onClick={handleConnectStripe}>
          <Settings className="w-4 h-4 mr-2" /> Connect Stripe account
        </Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Preferences</h3>
        <div className="space-y-3">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={emailNotifs}
              onChange={(e) => setEmailNotifs(e.target.checked)}
              className="rounded border-hairline text-amber focus:ring-amber"
            />
            <span className="text-body text-ink">Email notifications</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={smsAlerts}
              onChange={(e) => setSmsAlerts(e.target.checked)}
              className="rounded border-hairline text-amber focus:ring-amber"
            />
            <span className="text-body text-ink">SMS alerts</span>
          </label>
        </div>
      </div>
    </div>
  );
}
