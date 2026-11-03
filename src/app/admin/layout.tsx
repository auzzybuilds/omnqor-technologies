import Link from "next/link";
import { getAdminSession } from "@/lib/auth/session";
import { OmnqorMark } from "@/components/brand/logo";
import { logoutAdmin } from "@/app/admin/actions";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/applications", label: "Applications" },
  { href: "/admin/contacts", label: "Contacts" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/users", label: "Users" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();

  return (
    <div className="min-h-[70vh] border-b border-omnqor-border bg-omnqor-bg">
      {session ? (
        <div className="border-b border-omnqor-border bg-omnqor-elevated">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div className="flex items-center gap-3">
              <OmnqorMark size={28} />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-omnqor-subtle">
                  Administration
                </p>
                <p className="text-sm text-omnqor-muted">{session.email}</p>
              </div>
            </div>
            <nav className="flex flex-wrap gap-2" aria-label="Admin">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm text-omnqor-muted hover:bg-white/5 hover:text-omnqor-text"
                >
                  {link.label}
                </Link>
              ))}
              <form action={logoutAdmin}>
                <button
                  type="submit"
                  className="rounded-md px-3 py-2 text-sm text-omnqor-danger hover:bg-omnqor-danger/10"
                >
                  Log out
                </button>
              </form>
            </nav>
          </div>
        </div>
      ) : null}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
}
