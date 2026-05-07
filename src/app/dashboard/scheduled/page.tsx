import Link from "next/link";
import { GlassCard } from "@/components/ui/card";
import { buttonClasses } from "@/components/ui/button";

export default function ScheduledPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.24em] text-amber-200">Scheduled</p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">Publishing queue</h1>
        <p className="mt-3 max-w-2xl text-slate-300">Placeholder schedule view for upcoming posts and future Buffer integration.</p>
      </div>
      <GlassCard className="p-6 text-center">
        <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br from-amber-300 via-pink-300 to-violet-400" />
        <h2 className="mt-5 text-2xl font-black text-white">No scheduled posts yet</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
          Scheduling is a polished placeholder for the portfolio MVP. Create a project, export drafts, and connect scheduling later.
        </p>
        <Link className={buttonClasses({ className: "mt-6" })} href="/dashboard/new">
          Create New Content
        </Link>
      </GlassCard>
    </div>
  );
}
