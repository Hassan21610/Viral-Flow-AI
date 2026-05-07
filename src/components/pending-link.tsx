"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useState } from "react";

type PendingLinkProps = ComponentProps<typeof Link> & {
  pendingLabel?: React.ReactNode;
};

export function PendingLink({
  children,
  onClick,
  pendingLabel,
  ...props
}: PendingLinkProps) {
  const [isPending, setIsPending] = useState(false);

  return (
    <Link
      aria-busy={isPending}
      onClick={(event) => {
        onClick?.(event);

        if (
          event.defaultPrevented ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          props.target === "_blank"
        ) {
          return;
        }

        setIsPending(true);
      }}
      {...props}
    >
      {isPending && pendingLabel ? pendingLabel : children}
    </Link>
  );
}
