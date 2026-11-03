import Link from "next/link";
import { OmnqorWordmark } from "@/components/brand/logo";
import { brand, navLinks } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-omnqor-border bg-omnqor-elevated">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          <OmnqorWordmark />
          <p className="max-w-sm text-sm leading-relaxed text-omnqor-muted">
            {brand.secondary} {brand.tagline}
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-omnqor-subtle">
            Navigate
          </h2>
          <ul className="space-y-2 text-sm text-omnqor-muted">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-omnqor-text">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-omnqor-subtle">
            Connect
          </h2>
          <ul className="space-y-2 text-sm text-omnqor-muted">
            <li>
              <Link href="/contact" className="hover:text-omnqor-text">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/build" className="hover:text-omnqor-text">
                Apply to build
              </Link>
            </li>
            <li>
              <a
                href={`mailto:${brand.supportEmail}`}
                className="hover:text-omnqor-text"
              >
                {brand.supportEmail}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-omnqor-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-omnqor-subtle sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} OMNQOR Technologies. All rights reserved.</p>
          <p className="font-display tracking-[0.12em] text-omnqor-muted">
            THE CORE OF WHAT&apos;S NEXT.
          </p>
        </div>
      </div>
    </footer>
  );
}
