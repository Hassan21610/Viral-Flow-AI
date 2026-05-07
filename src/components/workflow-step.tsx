import { GlassCard } from "@/components/ui/card";

export function WorkflowStep({ title, index }: { title: string; index: number }) {
  return (
    <GlassCard className="relative h-full p-5">
      <div className="absolute left-5 right-5 top-0 h-px bg-gradient-to-r from-violet-400 via-fuchsia-400 to-orange-300" />
      <p className="text-sm font-bold text-orange-200">0{index + 1}</p>
      <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-400">
        Keep the repurposing process structured, editable, and easy to review.
      </p>
    </GlassCard>
  );
}
