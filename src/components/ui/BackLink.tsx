"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";
import { markProjectsReturn } from "@/lib/scroll-memory";

/**
 * Back link for the project detail pages. When the visitor arrived from the
 * Projects track, this navigates straight to the home page (not `history.back`,
 * which would return to whichever detail page came before) and the track
 * restores the exact card they left from. Direct visits fall through to the
 * normal `/#projects` navigation.
 */
export function BackLink({ href, onClick, ...rest }: ComponentProps<typeof Link>) {
  const router = useRouter();

  return (
    <Link
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (!markProjectsReturn()) return;

        event.preventDefault();
        router.push("/");
      }}
      {...rest}
    />
  );
}
