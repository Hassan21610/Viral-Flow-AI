import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function GlassCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/[0.065] shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-xl",
        className,
      )}
      {...props}
    />
  );
}

export function GradientCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-gradient-to-br from-violet-400/30 via-pink-400/20 to-orange-300/25 p-px shadow-[0_28px_90px_rgba(139,92,246,0.16)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_110px_rgba(236,72,153,0.22)]",
        className,
      )}
      {...props}
    />
  );
}

export function GradientCardInner({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "h-full rounded-2xl border border-white/10 bg-[#090b18]/90 backdrop-blur-2xl",
        className,
      )}
      {...props}
    />
  );
}
