"use client";

import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[60vh] rounded-3xl border border-rose-300/20 bg-rose-300/10 p-6 text-white shadow-2xl">
      <p className="text-sm font-black uppercase tracking-[0.22em] text-rose-200">Dashboard error</p>
      <h1 className="mt-3 text-3xl font-black">The dashboard render failed.</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-rose-50/80">
        {error.message || "Something interrupted the dashboard render. Try clearing the local auth session and signing in again."}
      </p>
      {error.digest ? <p className="mt-3 text-xs text-rose-100/60">Digest: {error.digest}</p> : null}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button className={buttonClasses()} onClick={reset} type="button">
          Try Again
        </button>
        <Link className={buttonClasses({ variant: "secondary" })} href="/auth/clear-session">
          Clear Auth Session
        </Link>
        <Link className={buttonClasses({ variant: "secondary" })} href="/">
          Back Home
        </Link>
      </div>
    </div>
  );
}
