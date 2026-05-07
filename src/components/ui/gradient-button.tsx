import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";
import { buttonClasses } from "@/components/ui/button";

export function GradientButton({
  href,
  className,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <Link className={buttonClasses({ className: `min-w-0 ${className ?? ""}` })} href={href} {...props}>
      {children}
    </Link>
  );
}
