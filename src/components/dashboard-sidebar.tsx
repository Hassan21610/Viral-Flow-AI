"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DashboardUser } from "@/components/dashboard-user";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/new", label: "Create" },
  { href: "/dashboard/projects", label: "Projects" },
  { href: "/dashboard/scheduled", label: "Scheduled" },
  { href: "/dashboard/analytics", label: "Analytics" },
  { href: "/dashboard/settings", label: "Settings" },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full shrink-0 lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] lg:w-64">
      <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-3 shadow-2xl backdrop-blur-2xl lg:rounded-3xl lg:p-4">
        <div className="flex items-center justify-between gap-3">
          <Logo />
          <div className="lg:hidden">
            <DashboardUser />
          </div>
        </div>
        <nav className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:mt-6 lg:flex-col lg:overflow-visible lg:pb-0">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`));

            return (
              <Link
                className={cn(
                  "min-w-fit rounded-2xl px-4 py-3 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-pink-400/60 focus:ring-offset-2 focus:ring-offset-[#050510]",
                  active
                    ? "bg-white text-[#050510]"
                    : "text-slate-300 hover:bg-white/[0.07] hover:text-white",
                )}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto hidden rounded-2xl border border-white/10 bg-[#070816] p-4 lg:block">
          <DashboardUser />
        </div>
      </div>
    </aside>
  );
}
