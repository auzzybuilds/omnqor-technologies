import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start gap-5 px-4 py-24 sm:px-6">
      <p className="text-xs uppercase tracking-[0.18em] text-omnqor-accent">404</p>
      <h1 className="font-display text-4xl font-semibold">Page not found</h1>
      <p className="text-omnqor-muted">
        The page you requested is not part of the OMNQOR site.
      </p>
      <Link href="/" className={cn(buttonVariants())}>
        Return home
      </Link>
    </div>
  );
}
