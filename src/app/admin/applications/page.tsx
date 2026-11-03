export const dynamic = "force-dynamic";
import { ApplicationManager } from "@/components/admin/application-manager";
import { listApplications } from "@/lib/store/local-store";

export default async function AdminApplicationsPage() {
  const items = await listApplications();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">Applications</h1>
        <p className="mt-2 text-sm text-omnqor-muted">
          Search, filter, update status, and keep internal notes.
        </p>
      </div>
      <ApplicationManager initialItems={items} />
    </div>
  );
}
