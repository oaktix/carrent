"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Home,
  Car,
  User,
  CreditCard,
  Calendar,
  LogIn,
  Plus,
  Briefcase,
  Shield,
  HelpCircle,
  Phone,
  FileCheck,
  Users,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollProgressBar } from "@/components/react-bits";

const PUBLIC_NAV_LINKS = [
  { href: "/browse", label: "Browse Vehicles", icon: Car },
  { href: "/how-it-works", label: "How It Works", icon: Calendar },
  { href: "/for-owners", label: "For Owners", icon: Briefcase },
  { href: "/managed-fleet", label: "Managed Fleet", icon: Shield },
  { href: "/faqs", label: "FAQs", icon: HelpCircle },
  { href: "/contact", label: "Contact", icon: Phone },
];

const DRIVER_DASH_LINKS = [
  { href: "/driver/dashboard", label: "Dashboard", icon: Home },
  { href: "/browse", label: "Browse", icon: Car },
  { href: "/driver/applications", label: "Applications", icon: Calendar },
  { href: "/driver/current-rental", label: "Rental", icon: Car },
  { href: "/driver/payments", label: "Payments", icon: CreditCard },
];

const OWNER_DASH_LINKS = [
  { href: "/owner/dashboard", label: "Dashboard", icon: Home },
  { href: "/owner/my-vehicles", label: "Vehicles", icon: Car },
  { href: "/owner/add-vehicle", label: "Add", icon: Plus },
  { href: "/owner/applications", label: "Applications", icon: Calendar },
  { href: "/owner/income", label: "Income", icon: Briefcase },
];

export type NavRole = "public" | "driver" | "owner" | "operations" | "admin";

export function TopNav({ role = "public" }: { role?: NavRole }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const links =
    role === "driver"
      ? DRIVER_DASH_LINKS
      : role === "owner"
        ? OWNER_DASH_LINKS
        : PUBLIC_NAV_LINKS;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bone/92 backdrop-blur-md border-b border-hairline">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-amber flex items-center justify-center text-white font-bold text-sm">
            C
          </div>
          <span className="text-lg font-bold tracking-tight text-ink">Carrent</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3.5 py-2 rounded-pill text-nav-link transition-colors",
                  active
                    ? "bg-amber text-white font-semibold"
                    : "text-body-muted hover:text-ink hover:bg-canvas-parchment/70"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/sign-in"
            className="px-4 py-2 rounded-pill text-button-utility text-ink hover:bg-canvas-parchment transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 rounded-pill bg-amber hover:bg-primary-focus text-white font-semibold text-button-utility transition-transform active:scale-95"
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-ink hover:bg-canvas-parchment transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          {/* Menu panel */}
          <div className="relative z-10 flex-1 flex flex-col bg-bone overflow-y-auto">
            <div className="flex items-center justify-between h-16 px-4 border-b border-hairline">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 font-bold text-ink text-lg"
              >
                <div className="w-8 h-8 rounded-lg bg-amber flex items-center justify-center text-white font-bold text-sm">
                  C
                </div>
                Carrent
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-ink hover:bg-canvas-parchment"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1.5">
              {links.map((link) => {
                const Icon = link.icon;
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 min-h-[44px] px-4 py-3 rounded-xl transition-colors text-body",
                      active
                        ? "bg-amber text-white font-semibold"
                        : "text-body-muted hover:text-ink hover:bg-surface-pearl"
                    )}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
              <div className="pt-4 mt-4 border-t border-hairline space-y-2.5">
                <Link
                  href="/sign-in"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center min-h-[44px] px-4 py-3 rounded-pill border border-hairline-strong bg-surface-pearl text-ink font-semibold"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center min-h-[44px] px-4 py-3 rounded-pill bg-amber text-white font-semibold"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export function BottomNav({ role = "public" }: { role?: NavRole }) {
  const pathname = usePathname();

  const links =
    role === "driver"
      ? [
          { href: "/driver/dashboard", label: "Home", icon: Home },
          { href: "/driver/applications", label: "Applies", icon: Calendar },
          { href: "/driver/current-rental", label: "Rental", icon: Car },
          { href: "/driver/payments", label: "Pay", icon: CreditCard },
          { href: "/driver/profile", label: "Profile", icon: User },
        ]
      : role === "owner"
        ? [
            { href: "/owner/dashboard", label: "Home", icon: Home },
            { href: "/owner/my-vehicles", label: "Vehicles", icon: Car },
            { href: "/owner/applications", label: "Requests", icon: Calendar },
            { href: "/owner/income", label: "Income", icon: Briefcase },
            { href: "/owner/settings", label: "Settings", icon: Settings },
          ]
        : role === "operations"
          ? [
              { href: "/operations/overview", label: "Overview", icon: Home },
              { href: "/operations/driver-verification", label: "Verify", icon: FileCheck },
              { href: "/operations/handover-schedule", label: "Handovers", icon: Calendar },
              { href: "/operations/rentals", label: "Rentals", icon: Car },
              { href: "/operations/maintenance", label: "Repairs", icon: Shield },
            ]
          : role === "admin"
            ? [
                { href: "/admin/overview", label: "Overview", icon: Home },
                { href: "/admin/users", label: "Users", icon: Users },
                { href: "/admin/vehicles", label: "Vehicles", icon: Car },
                { href: "/admin/payments", label: "Payments", icon: CreditCard },
                { href: "/admin/fee-settings", label: "Settings", icon: Settings },
              ]
            : [
                { href: "/", label: "Home", icon: Home },
                { href: "/browse", label: "Browse", icon: Car },
                { href: "/for-owners", label: "Owners", icon: Briefcase },
                { href: "/sign-in", label: "Sign In", icon: LogIn },
              ];

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-bone/95 backdrop-blur-md border-t border-hairline"
      aria-label="Mobile navigation"
    >
      <div className="flex items-center justify-around h-16 px-2">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 min-w-[56px] min-h-[44px] px-2 py-1 rounded-xl transition-colors",
                active ? "text-ink font-semibold" : "text-body-muted hover:text-ink"
              )}
            >
              <div
                className={cn(
                  "px-3 py-1 rounded-pill transition-colors",
                  active ? "bg-amber text-white" : "bg-transparent"
                )}
              >
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-[11px] leading-none">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-surface-tile-1 text-body-on-dark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber flex items-center justify-center text-white font-bold text-sm">
                C
              </div>
              <span className="text-lg font-bold tracking-tight text-white">Carrent</span>
            </Link>
            <p className="text-caption text-white/70 max-w-xs">
              UK &amp; Scotland-first vehicle rental marketplace and fleet management platform for private-hire and
              ride-hailing drivers.
            </p>
          </div>

          <div>
            <h4 className="text-caption font-semibold text-white mb-4">Marketplace</h4>
            <ul className="space-y-2.5 text-caption text-white/70">
              <li>
                <Link href="/browse" className="hover:text-amber transition-colors">
                  Browse Vehicles
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-amber transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/for-owners" className="hover:text-amber transition-colors">
                  For Vehicle Owners
                </Link>
              </li>
              <li>
                <Link href="/managed-fleet" className="hover:text-amber transition-colors">
                  Managed Fleet
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-caption font-semibold text-white mb-4">Portals</h4>
            <ul className="space-y-2.5 text-caption text-white/70">
              <li>
                <Link href="/driver/dashboard" className="hover:text-amber transition-colors">
                  Driver Dashboard
                </Link>
              </li>
              <li>
                <Link href="/owner/dashboard" className="hover:text-amber transition-colors">
                  Owner Dashboard
                </Link>
              </li>
              <li>
                <Link href="/operations/overview" className="hover:text-amber transition-colors">
                  Operations Portal
                </Link>
              </li>
              <li>
                <Link href="/admin/overview" className="hover:text-amber transition-colors">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-caption font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2.5 text-caption text-white/70">
              <li>
                <Link href="/faqs" className="hover:text-amber transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-amber transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/sign-in" className="hover:text-amber transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-amber transition-colors">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-caption text-white/60">
          <p>&copy; {new Date().getFullYear()} Carrent. Vehicle availability and eligibility are subject to final checks.</p>
          <p>Glasgow &bull; Edinburgh &bull; Aberdeen &bull; Dundee</p>
        </div>
      </div>
    </footer>
  );
}

export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-bone text-ink">
      <ScrollProgressBar />
      <TopNav role="public" />
      <main className="flex-1 pt-16 pb-20 lg:pb-0">{children}</main>
      <Footer />
      <BottomNav role="public" />
    </div>
  );
}
