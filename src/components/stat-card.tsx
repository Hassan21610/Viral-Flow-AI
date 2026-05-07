import { GradientCard, GradientCardInner } from "@/components/ui/card";

export function StatCard({
  label,
  value,
  detail,
  accent,
  icon,
}: {
  label: string;
  value: string;
  detail: string;
  accent: string;
  icon: string;
}) {
  return (
    <GradientCard>
      <GradientCardInner className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-400">{label}</p>
            <p className="mt-3 text-3xl font-black tracking-tight text-white">{value}</p>
          </div>
          <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${accent} text-xs font-black text-[#050510]`}>
            {icon}
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-300">{detail}</p>
      </GradientCardInner>
    </GradientCard>
  );
}
