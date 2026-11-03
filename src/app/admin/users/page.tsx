export const dynamic = "force-dynamic";
import { listUsers } from "@/lib/store/local-store";

export default async function AdminUsersPage() {
  const users = await listUsers();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">Users</h1>
        <p className="mt-2 text-sm text-omnqor-muted">
          Foundation for future Network profiles. Registration is not public yet;
          this surface is ready for administrator oversight when auth goes live.
        </p>
      </div>
      {users.length === 0 ? (
        <div className="border border-dashed border-omnqor-border-strong px-6 py-12 text-center text-sm text-omnqor-muted">
          No registered users yet. Connect Supabase Auth and enable registration
          when Network launches.
        </div>
      ) : (
        <ul className="divide-y divide-omnqor-border border border-omnqor-border">
          {users.map((user) => (
            <li key={user.id} className="px-4 py-3 text-sm">
              <span className="font-medium">{user.fullName || "Unnamed"}</span>
              <span className="text-omnqor-muted"> · {user.email}</span>
              <span className="text-omnqor-subtle"> · {user.role}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
