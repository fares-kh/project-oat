"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { scrollToHashFromLocation } from "@/lib/smooth-scroll";

export default function ScrollCoordinator() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.location.hash) {
      return;
    }

    const runScroll = () => {
      scrollToHashFromLocation();
    };

    runScroll();
    const retry = window.setTimeout(runScroll, 150);

    return () => window.clearTimeout(retry);
  }, [pathname]);

  return null;
}