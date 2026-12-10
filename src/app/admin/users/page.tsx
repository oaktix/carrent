"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { useAppStore } from "@/lib/store";

const INITIAL_USERS = [
  { id: "u1", name: "Jane Smith", email: "jane@example.com", role: "Driver", status: "Active", verified: "3/3 Docs" },
  { id: "u2", name: "Alex Morgan", email: "alex@fleet.co.uk", role: "Owner", status: "Active", verified: "Verified Owner" },
  { id: "u3", name: "Callum Fraser", email: "callum@example.com", role: "Driver", status: "Pending", verified: "1/3 Docs" },
];

export default function AdminUsers() {
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [selected, setSelected] = useState<(typeof INITIAL_USERS)[number] | null>(null);
  const [roleDraft, setRoleDraft] = useState("Driver");
  const [statusDraft, setStatusDraft] = useState("Active");

  useGsapReveal(contentRef, ":scope > *", []);

  const openEdit = (u: (typeof INITIAL_USERS)[number]) => {
    setSelected(u);
    setRoleDraft(u.role);
    setStatusDraft(u.status);
  };

  const saveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setUsers((prev) =>
      prev.map((u) => (u.id === selected.id ? { ...u, role: roleDraft, status: statusDraft } : u))
    );
    notify(`Updated ${selected.name} (${roleDraft} • ${statusDraft})`);
    setSelected(null);
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div>
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Users</h2>
        <p className="text-caption text-body-muted">Manage user accounts, role assignments, and account status.</p>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">User</th>
                <th className="pb-3 font-semibold text-ink">Role</th>
                <th className="pb-3 font-semibold text-ink">Verification</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-bone/60 transition-colors">
                  <td className="py-4">
                    <span className="text-body font-medium text-ink block">{u.name}</span>
                    <span className="text-xs text-body-muted">{u.email}</span>
                  </td>
                  <td className="py-4 text-body text-ink">{u.role}</td>
                  <td className="py-4 text-caption text-body-muted">{u.verified}</td>
                  <td className="py-4">
                    <span
                      className={`px-2.5 py-1 rounded-pill text-[11px] font-semibold ${
                        u.status === "Active"
                          ? "bg-amber text-white"
                          : u.status === "Suspended"
                            ? "bg-crimson/10 text-crimson"
                            : "bg-amber/15 text-ink"
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <Button variant="ghost" size="sm" onClick={() => openEdit(u)}>
                      Manage
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? `Manage ${selected.name}` : "Manage User"}>
        {selected && (
          <form onSubmit={saveUser} className="space-y-4">
            <div className="p-3.5 rounded-xl bg-bone border border-hairline text-caption">
              <p className="text-body-muted">{selected.email} &bull; {selected.verified}</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-caption font-semibold text-ink">Role</label>
              <select
                value={roleDraft}
                onChange={(e) => setRoleDraft(e.target.value)}
                className="h-12 w-full rounded-lg border border-hairline-strong bg-bone text-ink px-4 text-body focus:outline-none focus:ring-2 focus:ring-amber"
              >
                <option value="Driver">Driver</option>
                <option value="Owner">Owner</option>
                <option value="Fleet Manager">Fleet Manager</option>
                <option value="Administrator">Administrator</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-caption font-semibold text-ink">Account Status</label>
              <select
                value={statusDraft}
                onChange={(e) => setStatusDraft(e.target.value)}
                className="h-12 w-full rounded-lg border border-hairline-strong bg-bone text-ink px-4 text-body focus:outline-none focus:ring-2 focus:ring-amber"
              >
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Suspended">Suspended</option>
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setSelected(null)}>Cancel</Button>
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
