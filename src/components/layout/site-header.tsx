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
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-black/80 backdrop-blur-xl">
      <div className="omnqor-shell flex h-16 items-center justify-between gap-4 sm:h-[4.75rem]">
        <div className="min-w-0 shrink-0 overflow-visible">
          <OmnqorWordmark />
        </div>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-active={pathname === link.href}
              className="omnqor-link text-[0.8rem] font-medium tracking-[0.04em] focus-ring rounded-sm"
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/10 text-omnqor-text lg:hidden focus-ring"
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
          className="border-t border-white/[0.06] bg-black lg:hidden"
        >
          <nav
            className="omnqor-shell flex flex-col gap-1 py-5"
            aria-label="Mobile"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-sm px-2 py-3 text-base text-omnqor-muted hover:text-omnqor-text",
                  pathname === link.href && "text-omnqor-text",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/build"
              onClick={() => setOpen(false)}
              className={cn(buttonVariants({ size: "md" }), "mt-3 w-full")}
            >
              Build With Us
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
