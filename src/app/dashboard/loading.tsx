import { GlassCard } from "@/components/ui/card";

function SkeletonBlock({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-2xl border border-white/10 bg-white/[0.055] ${className}`}
    />
  );
}

export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <SkeletonBlock className="h-4 w-32" />
        <SkeletonBlock className="h-12 max-w-lg" />
        <SkeletonBlock className="h-5 max-w-2xl" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <GlassCard className="p-5" key={index}>
            <SkeletonBlock className="h-4 w-24" />
            <SkeletonBlock className="mt-5 h-10 w-20" />
            <SkeletonBlock className="mt-4 h-4 w-32" />
          </GlassCard>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <GlassCard className="p-5">
          <SkeletonBlock className="h-6 w-40" />
          <div className="mt-5 space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <SkeletonBlock className="h-16" key={index} />
            ))}
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <SkeletonBlock className="h-6 w-32" />
          <div className="mt-5 space-y-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <SkeletonBlock className="h-20" key={index} />
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
