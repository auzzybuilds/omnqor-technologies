import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Hexagonal circuit mark — app-icon friendly SVG derived from the brand emblem. */
export function OmnqorMark({
  className,
  size = 36,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <Image
      src="/brand/omnqor-mark.svg"
      alt=""
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      aria-hidden="true"
      unoptimized
    />
  );
}

/** Official OMNQOR logo lockup (emblem + wordmark + tagline). */
export function OmnqorLogo({
  className,
  priority = false,
  sizes = "(max-width: 768px) 240px, 360px",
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

/** Compact header lockup using the official logo artwork. */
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
        "inline-flex items-center rounded-md focus-ring",
        className,
      )}
      aria-label="OMNQOR Technologies home"
    >
      <Image
        src="/brand/omnqor-logo.jpg"
        alt="OMNQOR"
        width={180}
        height={121}
        priority
        className="h-9 w-auto object-contain sm:h-10"
      />
    </Link>
  );
}
