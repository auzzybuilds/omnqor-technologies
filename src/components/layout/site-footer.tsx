import Link from "next/link";
import { OmnqorMark, OmnqorWordmark } from "@/components/brand/logo";
import { brand, navLinks } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-white/[0.06] bg-black">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-omnqor-accent/40 to-transparent" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-48 w-48 rounded-full bg-omnqor-accent/10 blur-3xl" />
      <div className="omnqor-shell relative grid gap-8 py-10 sm:gap-12 sm:py-16 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-3 sm:space-y-5">
          <OmnqorWordmark />
          <p className="max-w-sm text-sm leading-relaxed text-omnqor-muted">
            A software company and innovation ecosystem—bringing people,
            technology, and ambitious ideas together to build what comes next.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-omnqor-subtle sm:mb-5">
            Company
          </h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-omnqor-muted sm:block sm:space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-omnqor-text"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-omnqor-subtle sm:mb-5">
            Contact
          </h2>
          <ul className="space-y-2 text-sm text-omnqor-muted sm:space-y-3">
            <li>
              <Link
                href="/contact"
                className="transition-colors hover:text-omnqor-text"
              >
                Business inquiries
              </Link>
            </li>
            <li>
              <Link
                href="/build"
                className="transition-colors hover:text-omnqor-text"
              >
                Apply to build
              </Link>
            </li>
            <li>
              <a
                href={`mailto:${brand.supportEmail}`}
                className="transition-colors hover:text-omnqor-text"
              >
                {brand.supportEmail}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="omnqor-shell flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 text-xs text-omnqor-subtle">
            <OmnqorMark size={18} />
            <p>
              © {new Date().getFullYear()} OMNQOR Technologies. All rights
              reserved.
            </p>
          </div>
          <p className="font-display text-[0.65rem] font-medium uppercase tracking-[0.22em] text-omnqor-muted">
            The core of what&apos;s next.
          </p>
        </div>
      </div>
    </footer>
  );
}
