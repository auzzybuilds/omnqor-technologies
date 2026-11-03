export const dynamic = "force-dynamic";
import { ContactManager } from "@/components/admin/contact-manager";
import { listContacts } from "@/lib/store/local-store";

export default async function AdminContactsPage() {
  const items = await listContacts();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">
          Contact inquiries
        </h1>
        <p className="mt-2 text-sm text-omnqor-muted">
          Review business and general messages submitted through the site.
        </p>
      </div>
      <ContactManager initialItems={items} />
    </div>
  );
}
