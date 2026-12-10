import { DashboardShell } from "@/components/dashboard-shell";

export default function OperationsLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell role="operations" userName="Ops">
      {children}
    </DashboardShell>
  );
}
