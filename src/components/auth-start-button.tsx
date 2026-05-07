"use client";

import { useUser } from "@clerk/nextjs";
import { GradientButton } from "@/components/ui/gradient-button";

export function AuthStartButton({
  children = "Start Creating",
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  const { isLoaded, isSignedIn } = useUser();
  const href = isLoaded && isSignedIn ? "/dashboard/new" : "/sign-up";

  return (
    <GradientButton className={className} href={href}>
      {children}
    </GradientButton>
  );
}
