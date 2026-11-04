import Link from "next/link";
import { OmnqorMark, OmnqorWordmark } from "@/components/brand/logo";
import { brand, navLinks } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-white/[0.06] bg-black">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-omnqor-accent/40 to-transparent" />
      <div className="omnqor-shell relative grid gap-10 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <OmnqorWordmark />
          <p className="max-w-sm text-sm leading-relaxed text-omnqor-muted">
            {brand.tagline}
          </p>
          <p className="max-w-sm text-sm font-light leading-relaxed text-omnqor-subtle">
            A next-generation software and AI company building purposeful
            technology for lasting value.
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-omnqor-subtle">
            Navigate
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
            <li>
              <Link
                href="/contact"
                className="transition-colors hover:text-omnqor-text"
              >
                Start a Project
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-omnqor-subtle">
            Contact
          </h2>
          <ul className="space-y-3 text-sm text-omnqor-muted">
            <li>
              <a
                href={`mailto:${brand.supportEmail}`}
                className="transition-colors hover:text-omnqor-text"
              >
                {brand.supportEmail}
              </a>
            </li>
            <li className="text-omnqor-subtle">
              Phone placeholder: {brand.supportPhone}
            </li>
            <li>
              <Link
                href="/contact"
                className="transition-colors hover:text-omnqor-text"
              >
                Project inquiries
              </Link>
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
          <p className="font-display text-[0.65rem] font-medium uppercase tracking-[0.2em] text-omnqor-muted">
            {brand.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
