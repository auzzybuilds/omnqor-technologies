import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Official hexagonal mark with safe transparent padding. */
export function OmnqorMark({
  className,
  size = 36,
}: {
  className?: string;
  size?: number;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/omnqor-mark.png"
      alt=""
      width={size}
      height={size}
      className={cn("shrink-0 object-contain", className)}
      aria-hidden="true"
      draggable={false}
    />
  );
}

/**
 * Full official lockup.
 * Uses the original artwork so the mark tips are never re-cropped.
 */
export function OmnqorLogo({
  className,
  priority = false,
  sizes = "(max-width: 768px) 88vw, 720px",
}: {
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      src="/brand/omnqor-logo.jpg"
      alt="OMNQOR — THE CORE OF WHAT'S NEXT."
      width={1168}
      height={784}
      priority={priority}
      sizes={sizes}
      className={cn("h-auto w-full object-contain", className)}
    />
  );
}

/**
 * Header wordmark: padded mark + typeset OMNQOR.
 * Avoids raster lockup cropping in the sticky header.
 */
export function OmnqorWordmark({
  className,
  href = "/",
}: {
  className?: string;
  href?: string;
  showMark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-sm focus-ring sm:gap-3",
        className,
      )}
      aria-label="OMNQOR Technologies home"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/omnqor-mark.png"
        alt=""
        width={44}
        height={44}
        className="h-9 w-9 object-contain sm:h-10 sm:w-10"
        aria-hidden="true"
        draggable={false}
      />
      <span className="font-display text-[0.95rem] font-semibold tracking-[0.2em] text-omnqor-text sm:text-[1.05rem]">
        OMNQOR
      </span>
    </Link>
  );
}
