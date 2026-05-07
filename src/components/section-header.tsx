import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={cn("mb-12", centered && "mx-auto max-w-3xl text-center")}>
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-fuchsia-200">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-slate-400 md:text-lg">{description}</p> : null}
    </div>
  );
}
