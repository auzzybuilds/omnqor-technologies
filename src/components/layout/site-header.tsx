"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { OmnqorWordmark } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { navLinks } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-omnqor-border/80 bg-omnqor-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <OmnqorWordmark />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm text-omnqor-muted transition-colors hover:text-omnqor-text focus-ring",
                pathname === link.href && "text-omnqor-text",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/build"
            className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
          >
            Build With Us
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-omnqor-border text-omnqor-text lg:hidden focus-ring"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-omnqor-border bg-omnqor-bg lg:hidden"
        >
          <nav
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4"
            aria-label="Mobile"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-md px-3 py-3 text-base text-omnqor-muted hover:bg-white/5 hover:text-omnqor-text",
                  pathname === link.href && "bg-white/5 text-omnqor-text",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/build"
              onClick={() => setOpen(false)}
              className={cn(buttonVariants({ size: "md" }), "mt-2 w-full")}
            >
              Build With Us
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
