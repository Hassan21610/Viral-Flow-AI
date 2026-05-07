export function StatPill({ label }: { label: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-200 backdrop-blur-xl">
      {label}
    </div>
  );
}
