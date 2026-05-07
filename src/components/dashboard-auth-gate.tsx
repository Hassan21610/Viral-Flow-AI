"use client";

import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function DashboardAuthGate({ children }: { children: React.ReactNode }) {
  const { isLoaded, isSignedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.replace("/sign-in?redirect_url=/dashboard");
    }
  }, [isLoaded, isSignedIn, router]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[#050510] px-6 py-10 text-white">
        <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-fuchsia-200">Loading dashboard</p>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-black/40">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-orange-300" />
          </div>
        </div>
      </div>
    );
  }

  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-[#050510] px-6 py-10 text-white">
        <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-fuchsia-200">Redirecting</p>
          <h1 className="mt-3 text-3xl font-black">Taking you to sign in.</h1>
        </div>
      </div>
    );
  }

  return children;
}
