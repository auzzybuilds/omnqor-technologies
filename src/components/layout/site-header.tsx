"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Menu, X } from "lucide-react";
import { OmnqorWordmark } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { navLinks } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-[100] border-b border-white/[0.06] bg-black/90 backdrop-blur-xl">
      <div className="omnqor-shell relative flex h-14 items-center justify-between gap-4 sm:h-20">
        <OmnqorWordmark />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-active={pathname === link.href}
              className="omnqor-link rounded-sm text-[0.8rem] font-medium tracking-[0.04em] focus-ring"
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
          className="relative z-[110] inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/15 bg-black text-omnqor-text lg:hidden focus-ring"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <div
          id={menuId}
          className="fixed inset-0 top-14 z-[105] flex flex-col bg-black lg:hidden sm:top-20"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
        >
          <nav className="omnqor-shell flex flex-1 flex-col gap-1 overflow-y-auto py-6" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-sm px-2 py-3.5 text-lg text-omnqor-muted transition-colors hover:text-omnqor-text",
                  pathname === link.href && "text-omnqor-text",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/build"
              onClick={() => setOpen(false)}
              className={cn(buttonVariants({ size: "md" }), "mt-4 w-full")}
            >
              Build With Us
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
