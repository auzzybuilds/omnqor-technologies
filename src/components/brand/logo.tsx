import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Official hexagonal mark (transparent PNG extracted from brand artwork). */
export function OmnqorMark({
  className,
  size = 36,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <Image
      src="/brand/omnqor-mark.png"
      alt=""
      width={size}
      height={Math.round(size * 1.13)}
      className={cn("shrink-0 object-contain", className)}
      aria-hidden="true"
      unoptimized
    />
  );
}

/** Full official lockup including tagline. */
export function OmnqorLogo({
  className,
  priority = false,
  sizes = "(max-width: 768px) 88vw, 640px",
}: {
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      src="/brand/omnqor-lockup.png"
      alt="OMNQOR — THE CORE OF WHAT'S NEXT."
      width={954}
      height={303}
      priority={priority}
      sizes={sizes}
      className={cn("h-auto w-full object-contain", className)}
      unoptimized
    />
  );
}

/** Compact nav lockup: mark + OMNQOR (no tagline). */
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
        "inline-flex items-center rounded-sm focus-ring",
        className,
      )}
      aria-label="OMNQOR Technologies home"
    >
      <Image
        src="/brand/omnqor-nav.png"
        alt="OMNQOR"
        width={200}
        height={42}
        priority
        className="h-8 w-auto object-contain sm:h-9"
        unoptimized
      />
    </Link>
  );
}
