import Link from "next/link";
import { GlassCard, GradientCard, GradientCardInner } from "@/components/ui/card";
import { buttonClasses } from "@/components/ui/button";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.24em] text-cyan-200">Analytics</p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">Content analytics</h1>
        <p className="mt-3 max-w-2xl text-slate-300">A polished placeholder for future platform performance and output insights.</p>
      </div>
      <GradientCard>
        <GradientCardInner className="p-6">
          <div className="grid gap-4 md:grid-cols-3">
            {["Format mix", "Draft velocity", "Scheduled coverage"].map((metric, index) => (
              <GlassCard className="p-5" key={metric}>
                <p className="text-sm text-slate-400">{metric}</p>
                <p className="mt-3 text-3xl font-black text-white">{[58, 72, 46][index]}%</p>
                <div className="mt-4 h-2 rounded-full bg-black/35">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-orange-300"
                    style={{ width: `${[58, 72, 46][index]}%` }}
                  />
                </div>
              </GlassCard>
            ))}
          </div>
        </GradientCardInner>
      </GradientCard>
      <GlassCard className="p-6 text-center">
        <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-300 via-fuchsia-300 to-orange-300" />
        <h2 className="mt-5 text-2xl font-black text-white">No connected analytics yet</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
          Performance reporting will become useful after scheduling and platform integrations are connected. For now, your generated drafts live in Projects.
        </p>
        <Link className={buttonClasses({ className: "mt-6", variant: "secondary" })} href="/dashboard/projects">
          View Projects
        </Link>
      </GlassCard>
    </div>
  );
}
