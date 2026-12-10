"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

const USERS = [
  { id: "u1", name: "Jane Smith", email: "jane@example.com", role: "Driver", status: "active", joined: "Mar 1, 2024" },
  { id: "u2", name: "Alex Fleet", email: "alex@example.com", role: "Owner", status: "active", joined: "Feb 15, 2024" },
  { id: "u3", name: "Mike Ross", email: "mike@example.com", role: "Driver", status: "suspended", joined: "Jan 20, 2024" },
  { id: "u4", name: "Sarah Lee", email: "sarah@example.com", role: "Owner", status: "active", joined: "Jan 10, 2024" },
  { id: "u5", name: "David Clark", email: "david@example.com", role: "Driver", status: "pending", joined: "Mar 5, 2024" },
  { id: "u6", name: "Emma Wilson", email: "emma@example.com", role: "Admin", status: "active", joined: "Dec 1, 2023" },
];

const ROLE_BADGE: Record<string, string> = {
  Driver: "bg-amber/15 text-ink",
  Owner: "bg-amber/15 text-ink",
  Admin: "bg-emerald-500/15 text-emerald-800",
};

const STATUS_BADGE: Record<string, string> = {
  active: "bg-amber/15 text-ink",
  suspended: "bg-crimson/10 text-crimson",
  pending: "bg-surface-pearl border border-hairline text-ink",
};

export default function AdminUsers() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleInvite = () => {
    notify("Invite user flow opened", "info");
  };

  const handleManage = (id: string) => {
    router.push(`/admin/users/${id}`);
    notify(`Opening user ${id}`, "info");
  };

  const handleToggleStatus = (user: typeof USERS[0]) => {
    const next = user.status === "active" ? "suspended" : "active";
    notify(`User ${user.name} marked as ${next}`, "success");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Users</h2>
        <Button onClick={handleInvite}>Invite user <ChevronRight className="w-4 h-4 ml-2" /></Button>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-body font-semibold text-ink">Platform users</h3>
          <span className="text-caption text-body-muted">{USERS.length} users</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-caption">
            <thead>
              <tr className="border-b border-hairline">
                <th className="pb-3 font-semibold text-ink">User</th>
                <th className="pb-3 font-semibold text-ink">Email</th>
                <th className="pb-3 font-semibold text-ink">Role</th>
                <th className="pb-3 font-semibold text-ink">Status</th>
                <th className="pb-3 font-semibold text-ink">Joined</th>
                <th className="pb-3 font-semibold text-ink">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bone/30">
              {USERS.map((user) => (
                <tr key={user.id} className="hover:bg-bone/30 transition-colors">
                  <td className="py-4 text-body text-ink">{user.name}</td>
                  <td className="py-4 text-body text-ink">{user.email}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${ROLE_BADGE[user.role]}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold ${STATUS_BADGE[user.status]}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4 text-body text-ink">{user.joined}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleManage(user.id)}>
                        Manage <ChevronRight className="w-3 h-3 ml-1" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleStatus(user)}
                        className="text-xs px-2 py-1"
                      >
                        {user.status === "active" ? "Suspend" : "Activate"}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
