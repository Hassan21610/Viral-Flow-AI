import { GlassCard } from "@/components/ui/card";

export function FeatureCard({
  title,
  description,
  accent,
  index,
}: {
  title: string;
  description: string;
  accent: string;
  index: number;
}) {
  return (
    <GlassCard className="group h-full p-5 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-300/30 hover:bg-white/[0.075]">
      <div className={`mb-5 grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${accent} text-xs font-black text-[#050510]`}>
        {String(index + 1).padStart(2, "0")}
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
    </GlassCard>
  );
}
