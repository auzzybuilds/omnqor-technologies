import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function isLoopbackOrigin(origin: string) {
  try {
    const host = new URL(origin).hostname;
    return host === "localhost" || host === "127.0.0.1" || host === "::1";
  } catch {
    return false;
  }
}

/** Static origin for sitemap/robots (env first). Prefer getMetadataBase() for share previews. */
export function absoluteUrl(path = "") {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  const fromVercel = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL.replace(/^https?:\/\//, "")}`
    : null;
  const base = fromEnv || fromVercel || "http://localhost:3456";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Request-aware site origin for Open Graph / Twitter cards.
 * Uses the public Host when NEXT_PUBLIC_SITE_URL is missing or still localhost
 * (e.g. Cloudflare quick tunnels), so crawlers never receive unreachable image URLs.
 */
export async function getMetadataBase(): Promise<URL> {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (configured && !isLoopbackOrigin(configured)) {
    return new URL(configured);
  }

  try {
    const { headers } = await import("next/headers");
    const h = await headers();
    const host = h.get("x-forwarded-host") || h.get("host");
    if (host) {
      const proto =
        h.get("x-forwarded-proto") ||
        (isLoopbackOrigin(`http://${host}`) ? "http" : "https");
      return new URL(`${proto}://${host}`);
    }
  } catch {
    // headers() unavailable outside a request (build-time tooling)
  }

  if (process.env.VERCEL_URL) {
    return new URL(
      `https://${process.env.VERCEL_URL.replace(/^https?:\/\//, "")}`,
    );
  }

  return new URL(configured || "http://localhost:3456");
}
