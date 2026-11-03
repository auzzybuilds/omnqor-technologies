export const dynamic = "force-dynamic";
import Link from "next/link";
import { getDashboardStats } from "@/lib/store/local-store";

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  const cards = [
    {
      label: "Applications",
      value: stats.applications,
      hint: `${stats.applicationsNew} new`,
      href: "/admin/applications",
    },
    {
      label: "Contact inquiries",
      value: stats.contacts,
      hint: `${stats.contactsNew} new`,
      href: "/admin/contacts",
    },
    {
      label: "Projects",
      value: stats.projects,
      hint: "Managed catalog",
      href: "/admin/projects",
    },
    {
      label: "Users",
      value: stats.users,
      hint: "Foundation ready",
      href: "/admin/users",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold">Dashboard</h1>
        <p className="mt-2 text-sm text-omnqor-muted">
          Operational overview for OMNQOR administrators.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="border border-omnqor-border bg-omnqor-panel/30 p-5 hover:border-omnqor-border-strong"
          >
            <p className="text-xs uppercase tracking-[0.14em] text-omnqor-subtle">
              {card.label}
            </p>
            <p className="mt-3 font-display text-3xl font-semibold">
              {card.value}
            </p>
            <p className="mt-1 text-xs text-omnqor-muted">{card.hint}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
