import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "dark";
};

export function buttonClasses({
  className,
  variant = "primary",
}: {
  className?: string;
  variant?: ButtonProps["variant"];
} = {}) {
  const variants = {
    primary:
      "bg-gradient-to-r from-violet-500 via-fuchsia-500 to-orange-400 text-white shadow-[0_18px_55px_rgba(236,72,153,0.34)] hover:scale-[1.02] hover:brightness-110 hover:shadow-[0_22px_70px_rgba(251,146,60,0.28)]",
    secondary:
      "border border-white/15 bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] hover:scale-[1.02] hover:border-pink-300/35 hover:bg-white/[0.13]",
    ghost: "text-slate-300 hover:bg-white/[0.08] hover:text-white",
    dark: "border border-violet-300/20 bg-[#0b1020] text-white hover:scale-[1.02] hover:border-fuchsia-300/40 hover:bg-[#12172b]",
  };

  return cn(
    "inline-flex h-12 max-w-full items-center justify-center rounded-2xl px-5 text-sm font-semibold transition duration-300 focus:outline-none focus:ring-2 focus:ring-pink-400/60 focus:ring-offset-2 focus:ring-offset-[#050510]",
    "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100 disabled:hover:brightness-100",
    variants[variant],
    className,
  );
}

export function Button({
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonClasses({ className, variant })}
      type={type}
      {...props}
    />
  );
}
