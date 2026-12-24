"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { scrollToElementById } from "@/lib/smooth-scroll";

type SmoothScrollLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
  "aria-label"?: string;
};

export default function SmoothScrollLink({
  href,
  className,
  children,
  onNavigate,
  "aria-label": ariaLabel,
}: SmoothScrollLinkProps) {
  const pathname = usePathname();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    let url: URL;
    try {
      url = new URL(href, window.location.origin);
    } catch {
      return;
    }

    if (!url.hash) {
      return;
    }

    const targetId = url.hash.slice(1);
    const onSamePage = url.pathname === pathname;

    if (onSamePage) {
      event.preventDefault();
      scrollToElementById(targetId);
      window.history.pushState(null, "", `${url.pathname}${url.hash}`);
      onNavigate?.();
      return;
    }

    onNavigate?.();
  };

  return (
    <Link
      href={href}
      className={className}
      aria-label={ariaLabel}
      onClick={handleClick}
    >
      {children}
    </Link>
  );
}