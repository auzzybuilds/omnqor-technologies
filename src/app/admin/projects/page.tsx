export const dynamic = "force-dynamic";
import { Badge } from "@/components/ui/badge";
import { listAllProjects } from "@/lib/store/local-store";

export default async function AdminProjectsPage() {
  const projects = await listAllProjects();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">Projects</h1>
        <p className="mt-2 text-sm text-omnqor-muted">
          Catalog foundation for OMNQOR Systems. Public visibility is controlled
          per project.
        </p>
      </div>
      <ul className="divide-y divide-omnqor-border border border-omnqor-border">
        {projects.map((project) => (
          <li
            key={project.id}
            className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-medium">{project.title}</p>
              <p className="text-xs text-omnqor-muted">/{project.slug}</p>
            </div>
            <div className="flex gap-2">
              <Badge>{project.status}</Badge>
              {project.isConcept ? <Badge tone="warning">concept</Badge> : null}
              {project.isPublic ? (
                <Badge tone="success">public</Badge>
              ) : (
                <Badge>private</Badge>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
