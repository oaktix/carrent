"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Home,
  User,
  Shield,
  Calendar,
  Car,
  CreditCard,
  Briefcase,
  LogOut,
  Settings,
  Bell,
  FileCheck,
  Wrench,
  Users,
  ClipboardList,
  AlertTriangle,
  BarChart3,
  FileText,
  Percent,
  CheckSquare,
  Plus,
  Search,
  ChevronRight,
} from "lucide-react";
import { BottomNav } from "@/components/navigation";
import { Modal } from "@/components/ui";
import { cn } from "@/lib/utils";

const DRIVER_ITEMS = [
  { href: "/driver/dashboard", label: "Dashboard", icon: Home },
  { href: "/driver/profile", label: "Profile", icon: User },
  { href: "/driver/verification", label: "Verification", icon: Shield },
  { href: "/browse", label: "Browse Vehicles", icon: Car },
  { href: "/driver/applications", label: "Applications", icon: Calendar },
  { href: "/driver/current-rental", label: "Current Rental", icon: Car },
  { href: "/driver/agreements", label: "Agreements", icon: FileText },
  { href: "/driver/payments", label: "Payments", icon: CreditCard },
  { href: "/driver/inspections", label: "Inspections", icon: CheckSquare },
  { href: "/driver/maintenance", label: "Maintenance", icon: Wrench },
  { href: "/driver/notifications", label: "Notifications", icon: Bell },
  { href: "/driver/support", label: "Support", icon: Briefcase },
];

const OWNER_ITEMS = [
  { href: "/owner/dashboard", label: "Dashboard", icon: Home },
  { href: "/owner/my-vehicles", label: "My Vehicles", icon: Car },
  { href: "/owner/add-vehicle", label: "Add Vehicle", icon: Plus },
  { href: "/owner/applications", label: "Applications", icon: Calendar },
  { href: "/owner/rentals", label: "Rentals", icon: CreditCard },
  { href: "/owner/availability", label: "Availability", icon: Calendar },
  { href: "/owner/income", label: "Income & Payouts", icon: Briefcase },
  { href: "/owner/maintenance", label: "Maintenance", icon: Wrench },
  { href: "/owner/inspections", label: "Inspections", icon: CheckSquare },
  { href: "/owner/compliance", label: "Compliance", icon: Shield },
  { href: "/owner/settings", label: "Settings", icon: Settings },
];

const OPERATIONS_ITEMS = [
  { href: "/operations/overview", label: "Overview", icon: Home },
  { href: "/operations/driver-verification", label: "Driver Verification", icon: FileCheck },
  { href: "/operations/vehicle-review", label: "Vehicle Review", icon: Car },
  { href: "/operations/rentals", label: "Rentals", icon: ClipboardList },
  { href: "/operations/handover-schedule", label: "Handover Schedule", icon: Calendar },
  { href: "/operations/return-schedule", label: "Return Schedule", icon: Calendar },
  { href: "/operations/inspections", label: "Inspections", icon: CheckSquare },
  { href: "/operations/maintenance", label: "Maintenance", icon: Wrench },
  { href: "/operations/managed-fleet", label: "Managed Fleet", icon: Shield },
];

const ADMIN_ITEMS = [
  { href: "/admin/overview", label: "Overview", icon: Home },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/roles", label: "Roles", icon: Shield },
  { href: "/admin/vehicles", label: "Vehicles", icon: Car },
  { href: "/admin/listings", label: "Listings", icon: ClipboardList },
  { href: "/admin/applications", label: "Applications", icon: Calendar },
  { href: "/admin/rentals", label: "Rentals", icon: Car },
  { href: "/admin/payments", label: "Payments", icon: CreditCard },
  { href: "/admin/deposits", label: "Deposits", icon: Briefcase },
  { href: "/admin/payouts", label: "Payouts", icon: Briefcase },
  { href: "/admin/fee-settings", label: "Fee Settings", icon: Percent },
  { href: "/admin/compliance", label: "Compliance", icon: FileCheck },
  { href: "/admin/disputes", label: "Disputes", icon: AlertTriangle },
  { href: "/admin/reports", label: "Reports", icon: BarChart3 },
  { href: "/admin/audit-logs", label: "Audit Logs", icon: FileText },
];

export type DashboardRole = "driver" | "owner" | "operations" | "admin";

const ROLE_LABELS: Record<DashboardRole, string> = {
  driver: "Driver Portal",
  owner: "Owner Portal",
  operations: "Operations Portal",
  admin: "Admin Portal",
};

export function DashboardShell({
  role,
  children,
  userName,
}: {
  role: DashboardRole;
  children: React.ReactNode;
  userName?: string;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const items =
    role === "driver"
      ? DRIVER_ITEMS
      : role === "owner"
        ? OWNER_ITEMS
        : role === "operations"
          ? OPERATIONS_ITEMS
          : ADMIN_ITEMS;

  const filteredItems = items.filter((i) =>
    i.label.toLowerCase().includes(commandQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-bone text-ink">
      <header className="border-b border-hairline bg-bone/92 backdrop-blur-md sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 lg:px-8 h-16">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-ink hover:bg-canvas-parchment transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            <Link href={`/${role === "operations" ? "operations/overview" : role === "admin" ? "admin/overview" : `${role}/dashboard`}`} className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber flex items-center justify-center text-white font-bold text-sm">
                C
              </div>
              <span className="font-bold text-ink text-lg tracking-tight">Carrent</span>
            </Link>
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-pill bg-canvas-parchment text-body-muted text-xs font-medium">
              {ROLE_LABELS[role]}
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="inline-flex items-center gap-2 min-h-[36px] px-3 py-1.5 rounded-pill border border-hairline bg-surface-pearl text-caption text-body-muted hover:text-ink hover:border-hairline-strong transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Quick jump</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-bone rounded border border-hairline">
                ⌘K
              </kbd>
            </button>
            <Link
              href="/browse"
              className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-pill text-caption text-body-muted hover:text-ink hover:bg-canvas-parchment transition-colors"
            >
              Marketplace
            </Link>
            <Link
              href={role === "driver" ? "/driver/notifications" : `/${role === "operations" ? "operations/overview" : role === "admin" ? "admin/overview" : `${role}/dashboard`}`}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full text-body-muted hover:text-ink hover:bg-canvas-parchment relative transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-amber" />
            </Link>
            <div className="w-9 h-9 rounded-full bg-amber text-white flex items-center justify-center text-sm font-bold">
              {userName?.charAt(0)?.toUpperCase() || "U"}
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 lg:flex relative">
        {/* Mobile sidebar drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-ink/40 backdrop-blur-xs"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="relative z-10 w-72 max-w-[85vw] bg-surface-pearl border-r border-hairline flex flex-col h-full">
              <div className="h-16 px-4 border-b border-hairline flex items-center justify-between">
                <span className="font-bold text-ink text-lg">{ROLE_LABELS[role]}</span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-ink hover:bg-canvas-parchment"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto p-3 space-y-1">
                {items.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={cn(
                        "flex items-center gap-3 min-h-[44px] px-3.5 py-2.5 rounded-xl transition-colors text-caption",
                        isActive
                          ? "bg-amber text-white font-semibold"
                          : "text-body-muted hover:text-ink hover:bg-canvas-parchment/60"
                      )}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
              <div className="p-3 border-t border-hairline">
                <Link
                  href="/sign-in"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-3 min-h-[44px] px-3.5 py-2.5 rounded-xl text-crimson hover:bg-crimson/10 transition-colors text-caption font-semibold"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign out</span>
                </Link>
              </div>
            </aside>
          </div>
        )}

        {/* Desktop sidebar */}
        <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] flex-col border-r border-hairline bg-surface-pearl">
          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-colors text-caption",
                    isActive
                      ? "bg-amber text-white font-semibold"
                      : "text-body-muted hover:text-ink hover:bg-canvas-parchment/60"
                  )}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="p-3 border-t border-hairline">
            <Link
              href="/sign-in"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-crimson hover:bg-crimson/10 transition-colors text-caption font-semibold"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign out</span>
            </Link>
          </div>
        </aside>

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-12">{children}</main>
      </div>

      <BottomNav role={role} />

      <Modal open={commandOpen} onClose={() => setCommandOpen(false)} title="Quick Navigation">
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-body-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              autoFocus
              value={commandQuery}
              onChange={(e) => setCommandQuery(e.target.value)}
              placeholder={`Search ${ROLE_LABELS[role]} pages…`}
              className="w-full h-11 rounded-lg border border-hairline-strong bg-bone pl-10 pr-4 text-body text-ink focus:outline-none focus:ring-2 focus:ring-amber"
            />
          </div>

          <div className="max-h-60 overflow-y-auto space-y-1">
            {filteredItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setCommandOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-bone text-caption text-ink transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-body-muted" />
                    {item.label}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-body-muted" />
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-hairline">
            <span className="block text-[11px] font-semibold text-body-muted uppercase tracking-wider mb-2">
              Switch Portal
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { label: "Driver", href: "/driver/dashboard" },
                { label: "Owner", href: "/owner/dashboard" },
                { label: "Operations", href: "/operations/overview" },
                { label: "Admin", href: "/admin/overview" },
              ].map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  onClick={() => setCommandOpen(false)}
                  className="px-3 py-2 rounded-lg border border-hairline bg-bone hover:border-amber text-center text-xs font-semibold text-ink transition-colors"
                >
                  {p.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
