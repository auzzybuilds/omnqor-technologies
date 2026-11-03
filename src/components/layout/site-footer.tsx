import Link from "next/link";
import { OmnqorMark, OmnqorWordmark } from "@/components/brand/logo";
import { brand, navLinks } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/[0.06] bg-black">
      <div className="omnqor-shell grid gap-12 py-16 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-5">
          <OmnqorWordmark />
          <p className="max-w-sm text-sm leading-relaxed text-omnqor-muted">
            A software company and innovation ecosystem—bringing people,
            technology, and ambitious ideas together to build what comes next.
          </p>
        </div>

        <div>
          <h2 className="mb-5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-omnqor-subtle">
            Company
          </h2>
          <ul className="space-y-3 text-sm text-omnqor-muted">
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
          <h2 className="mb-5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-omnqor-subtle">
            Contact
          </h2>
          <ul className="space-y-3 text-sm text-omnqor-muted">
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
