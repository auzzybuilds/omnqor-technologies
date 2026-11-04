"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { OmnqorWordmark } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { navLinks } from "@/lib/brand";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

function linkIsActive(pathname: string, href: string) {
  // Hash section links are not "page-active"; only mark discrete routes.
  if (href.includes("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const menuId = useId();

  useEffect(() => {
    const handle = window.setTimeout(() => setOpen(false), 0);
    return () => window.clearTimeout(handle);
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

  const mobileMenu =
    open && mounted
      ? createPortal(
          <div
            id={menuId}
            className="fixed inset-0 z-[200] flex flex-col bg-[#050505] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
          >
            <div className="omnqor-shell flex h-14 items-center justify-between sm:h-20">
              <OmnqorWordmark />
              <button
                type="button"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/15 bg-black text-omnqor-text focus-ring"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <nav
              className="omnqor-shell flex flex-1 flex-col gap-1 overflow-y-auto border-t border-white/[0.06] py-4"
              aria-label="Mobile"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-sm px-2 py-3.5 text-lg text-omnqor-muted transition-colors hover:text-omnqor-text",
                    linkIsActive(pathname, link.href) && "text-omnqor-text",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className={cn(buttonVariants({ size: "lg" }), "mt-4")}
              >
                Start a Project
              </Link>
            </nav>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <header className="omnqor-nav-glass sticky top-0 z-[100] border-b border-white/[0.06] backdrop-blur-xl">
        <div className="omnqor-shell relative flex h-14 items-center justify-between gap-4 sm:h-20">
          <OmnqorWordmark />

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-active={linkIsActive(pathname, link.href)}
                className="omnqor-link rounded-sm text-[0.78rem] font-medium tracking-[0.06em] focus-ring"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center lg:flex">
            <Link
              href="/contact"
              className={cn(buttonVariants({ size: "sm" }), "min-w-[132px]")}
            >
              Start a Project
            </Link>
          </div>

          <button
            type="button"
            className="relative z-[110] ml-auto inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/15 bg-black text-omnqor-text lg:ml-0 lg:hidden focus-ring"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>
      {mobileMenu}
    </>
  );
}
