"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef, useState } from "react";
import { Button, Input, Modal } from "@/components/ui";
import { Settings, CheckCircle2 } from "lucide-react";
import { useAppStore } from "@/lib/store";

export default function OwnerSettings() {
  const { notify, ownerRepairCap, setOwnerRepairCap } = useAppStore();
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [whatsappNotifs, setWhatsappNotifs] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [capDraft, setCapDraft] = useState(ownerRepairCap);
  const [stripeOpen, setStripeOpen] = useState(false);
  const [stripeConnected, setStripeConnected] = useState(false);
  const [sortCode, setSortCode] = useState("20-00-00");
  const [accountNumber, setAccountNumber] = useState("55779911");
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setOwnerRepairCap(capDraft);
    notify(`Settings saved (Auto-approve repair cap: £${capDraft})`, "success");
  };

  const handleStripeSave = (e: React.FormEvent) => {
    e.preventDefault();
    setStripeConnected(true);
    setStripeOpen(false);
    notify("Stripe Connect payout account linked");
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
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-body font-semibold text-ink">Payout details</h3>
          {stripeConnected && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-pill bg-amber text-white text-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" /> Connected
            </span>
          )}
        </div>
        <p className="text-caption text-body-muted mb-4">
          {stripeConnected
            ? `Connected to UK Bank ending in ${accountNumber.slice(-4)} via Stripe Connect.`
            : "Payouts are processed through Stripe Connect."}
        </p>
        <Button variant="ghost" className="w-full" onClick={() => setStripeOpen(true)}>
          <Settings className="w-4 h-4 mr-2" /> {stripeConnected ? "Update Stripe Connect Account" : "Connect Stripe account"}
        </Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-body font-semibold text-ink">Auto-approve maintenance cap</h3>
          <span className="text-lead font-bold text-egyptian tabular-nums">£{capDraft}</span>
        </div>
        <p className="text-caption text-body-muted mb-4">
          Allow Operations to approve minor repairs up to this amount without waiting for manual sign-off, reducing
          vehicle downtime.
        </p>
        <input
          type="range"
          min={0}
          max={500}
          step={25}
          value={capDraft}
          onChange={(e) => setCapDraft(Number(e.target.value))}
          className="w-full accent-amber cursor-pointer mb-3"
        />
        <div className="flex justify-between text-xs text-body-muted mb-4">
          <span>£0 (Always ask)</span>
          <span>£150 (Recommended)</span>
          <span>£500</span>
        </div>
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            setOwnerRepairCap(capDraft);
            notify(`Maintenance cap updated to £${capDraft}`);
          }}
        >
          Save Repair Cap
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
              checked={whatsappNotifs}
              onChange={(e) => setWhatsappNotifs(e.target.checked)}
              className="rounded border-hairline text-amber focus:ring-amber"
            />
            <span className="text-body text-ink">WhatsApp notifications (Rimbra.app)</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={pushNotifs}
              onChange={(e) => setPushNotifs(e.target.checked)}
              className="rounded border-hairline text-amber focus:ring-amber"
            />
            <span className="text-body text-ink">Browser &amp; PWA push notifications</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={smsAlerts}
              onChange={(e) => setSmsAlerts(e.target.checked)}
              className="rounded border-hairline text-amber focus:ring-amber"
            />
            <span className="text-body text-ink">Backup alerts</span>
          </label>
        </div>
      </div>

      <Modal open={stripeOpen} onClose={() => setStripeOpen(false)} title="Stripe Connect Payouts">
        <form onSubmit={handleStripeSave} className="space-y-4">
          <Input label="UK Sort Code" value={sortCode} onChange={(e) => setSortCode(e.target.value)} required />
          <Input label="Account Number" value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} required />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setStripeOpen(false)}>Cancel</Button>
            <Button type="submit">Link Payout Account</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
