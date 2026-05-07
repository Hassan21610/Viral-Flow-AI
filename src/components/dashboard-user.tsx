"use client";

import { UserButton, useUser } from "@clerk/nextjs";

export function DashboardUser() {
  const { isLoaded, user } = useUser();
  const displayName =
    user?.fullName || user?.primaryEmailAddress?.emailAddress || "ViralFlow user";
  const detail = user?.primaryEmailAddress?.emailAddress || "Signed in";

  return (
    <div className="flex items-center gap-3">
      <UserButton
        appearance={{
          elements: {
            avatarBox: "h-10 w-10 rounded-xl border border-white/10",
          },
        }}
      />
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-white">
          {isLoaded ? displayName : "Loading user..."}
        </p>
        <p className="truncate text-xs text-slate-500">{isLoaded ? detail : "Please wait"}</p>
      </div>
    </div>
  );
}
