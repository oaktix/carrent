"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { Shield, CheckCircle2 } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const INITIAL_ROLES = [
  { role: "Driver", perms: ["Browse vehicles", "Submit applications", "Upload verification docs", "Sign agreements", "Pay via Stripe"] },
  { role: "Owner", perms: ["Add & edit vehicles", "Manage availability", "Review applications", "View income & payouts"] },
  { role: "Fleet Manager", perms: ["Review driver docs", "Approve managed vehicles", "Record inspections", "Assign maintenance"] },
  { role: "Administrator", perms: ["Manage users & roles", "Configure platform fees", "Resolve disputes", "View audit logs"] },
];

const ALL_PERMS = [
  "Browse vehicles",
  "Submit applications",
  "Upload verification docs",
  "Sign agreements",
  "Pay via Stripe",
  "Add & edit vehicles",
  "Manage availability",
  "Review applications",
  "View income & payouts",
  "Review driver docs",
  "Approve managed vehicles",
  "Record inspections",
  "Assign maintenance",
  "Manage users & roles",
  "Configure platform fees",
  "Resolve disputes",
  "View audit logs",
];

export default function AdminRoles() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [roles, setRoles] = useState(INITIAL_ROLES);
  const [editing, setEditing] = useState<(typeof INITIAL_ROLES)[number] | null>(null);
  const [draftPerms, setDraftPerms] = useState<string[]>([]);

  useGsapReveal(contentRef, ":scope > *", []);

  const openEdit = (r: (typeof INITIAL_ROLES)[number]) => {
    setEditing(r);
    setDraftPerms(r.perms);
  };

  const togglePerm = (perm: string) => {
    setDraftPerms((prev) => (prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]));
  };

  const savePerms = () => {
    if (!editing) return;
    setRoles((prev) => prev.map((r) => (r.role === editing.role ? { ...r, perms: draftPerms } : r)));
    notify(`Permissions updated for ${editing.role}`);
    setEditing(null);
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-4xl">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Roles &amp; permissions</h2>
        <p className="text-caption text-body-muted">Configure role-based access control enforced by server &amp; RLS policies.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {roles.map((r) => (
          <div key={r.role} className="rounded-2xl border border-hairline bg-surface-pearl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lead font-semibold text-ink">{r.role}</h3>
                <Shield className="w-5 h-5 text-amber" />
              </div>
              <p className="text-caption text-body-muted mb-4">{r.perms.length} permissions enabled</p>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {r.perms.map((p) => (
                  <span key={p} className="px-2.5 py-1 rounded-md bg-bone border border-hairline text-xs text-ink">
                    {p}
                  </span>
                ))}
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => openEdit(r)}>
              Configure Permissions
            </Button>
          </div>
        ))}
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing ? `${editing.role} Permissions` : "Permissions"}>
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
            {ALL_PERMS.map((perm) => {
              const active = draftPerms.includes(perm);
              return (
                <button
                  key={perm}
                  type="button"
                  onClick={() => togglePerm(perm)}
                  className={cn(
                    "flex items-center gap-2.5 p-2.5 rounded-lg border text-left text-xs transition-colors cursor-pointer",
                    active ? "border-amber bg-amber/15 text-ink font-semibold" : "border-hairline bg-bone text-body-muted"
                  )}
                >
                  <CheckCircle2 className={cn("w-4 h-4 shrink-0", active ? "text-amber" : "text-body-muted")} />
                  <span>{perm}</span>
                </button>
              );
            })}
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
            <Button onClick={savePerms}>Save Permissions</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
