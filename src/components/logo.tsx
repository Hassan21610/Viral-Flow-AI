import Link from "next/link";

export function Logo() {
  return (
    <Link className="flex items-center gap-2.5" href="/">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-500 via-pink-500 to-orange-400 text-sm font-black text-white shadow-[0_14px_38px_rgba(236,72,153,0.32)]">
        VF
      </span>
      <span className="text-base font-black tracking-tight text-white sm:text-lg">ViralFlow AI</span>
    </Link>
  );
}
