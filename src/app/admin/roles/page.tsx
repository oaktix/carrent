"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { useAppStore } from "@/lib/store";

const ROLES = [
  { name: "Super administrator", users: 1, permissions: "All" },
  { name: "Administrator", users: 3, permissions: "Users, vehicles, payments" },
  { name: "Fleet manager", users: 2, permissions: "Vehicles, rentals, maintenance" },
  { name: "Driver", users: 840, permissions: "Rentals, payments, profile" },
  { name: "Owner", users: 340, permissions: "Vehicles, payouts, listings" },
  { name: "Mechanic", users: 12, permissions: "Maintenance, inspections" },
];

export default function AdminRoles() {
  const router = useRouter();
  const { notify } = useAppStore();
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleManage = (role: string) => {
    router.push(`/admin/roles/${role.toLowerCase().replace(/\s+/g, "-")}`);
    notify(`Managing ${role} permissions`, "info");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-2xl">
      <h2 className="text-display-lg font-semibold tracking-tight text-ink">Roles & permissions</h2>
      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <div className="space-y-3">
          {ROLES.map((r) => (
            <div key={r.name} className="flex items-center justify-between p-3 rounded-lg border border-hairline">
              <div>
                <span className="text-body text-ink">{r.name}</span>
                <p className="text-caption text-body-muted">{r.users} users &bull; {r.permissions}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => handleManage(r.name)}>
                Manage
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
