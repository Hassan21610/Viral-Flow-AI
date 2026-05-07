import { BackgroundGlow } from "@/components/background-glow";
import { DashboardAuthGate } from "@/components/dashboard-auth-gate";
import { DashboardShell } from "@/components/dashboard-shell";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardAuthGate>
      <BackgroundGlow />
      <DashboardShell>{children}</DashboardShell>
    </DashboardAuthGate>
  );
}
