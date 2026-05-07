"use client";

import Link from "next/link";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
import { buttonClasses } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";

export function AuthNavActions() {
  const { isLoaded, isSignedIn } = useUser();

  if (!isLoaded) {
    return <div className="h-10 w-28 rounded-2xl border border-white/10 bg-white/[0.04]" />;
  }

  return (
    <>
      <div className="hidden items-center gap-3 sm:flex">
        {!isSignedIn ? (
          <>
          <SignInButton mode="modal">
            <button className={buttonClasses({ className: "h-10 px-4", variant: "secondary" })} type="button">
              Sign In
            </button>
          </SignInButton>
          <GradientButton className="h-10 px-4" href="/sign-up">
            Start Creating
          </GradientButton>
          </>
        ) : (
          <>
          <Link className={buttonClasses({ className: "h-10 px-4", variant: "secondary" })} href="/dashboard">
            Dashboard
          </Link>
          <UserButton
            appearance={{
              elements: {
                avatarBox: "h-10 w-10 rounded-2xl border border-white/10",
              },
            }}
          />
          </>
        )}
      </div>
      <div className="sm:hidden">
        {!isSignedIn ? (
          <Link className={buttonClasses({ className: "h-10 px-4" })} href="/sign-up">
            Start
          </Link>
        ) : (
          <UserButton />
        )}
      </div>
    </>
  );
}
