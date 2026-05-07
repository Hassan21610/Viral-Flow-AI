import { DashboardUser } from "@/components/dashboard-user";
import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { PendingLink } from "@/components/pending-link";
import { buttonClasses } from "@/components/ui/button";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#050510] text-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 sm:py-6 lg:flex-row lg:gap-6 lg:px-8 lg:py-8">
        <DashboardSidebar />
        <div className="min-w-0 flex-1">
          <header className="mb-6 rounded-3xl border border-white/10 bg-white/[0.04] p-3 shadow-2xl backdrop-blur-2xl">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <label className="min-w-0 flex-1">
                <span className="sr-only">Search projects and drafts</span>
                <input
                  className="h-11 w-full rounded-2xl border border-white/10 bg-[#070816] px-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-300/40"
                  placeholder="Search projects, drafts, formats..."
                />
              </label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <PendingLink className={buttonClasses({ className: "h-11 w-full md:w-auto" })} href="/dashboard/new" pendingLabel="Opening...">
                  Create New Content
                </PendingLink>
                <div className="hidden md:block">
                  <DashboardUser />
                </div>
              </div>
            </div>
          </header>
          <main className="min-w-0 pb-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
