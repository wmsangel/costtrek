"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { track } from "@/lib/track";

/** Internal link that reports `cta_click{placement}` (network standard, no personal data). */
export default function TrackedLink({ placement, onClick, ...rest }: ComponentProps<typeof Link> & { placement: string }) {
  return (
    <Link
      {...rest}
      onClick={(e) => {
        track("cta_click", { placement }, { placement });
        onClick?.(e);
      }}
    />
  );
}
