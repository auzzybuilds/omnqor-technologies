import { promises as fs } from "fs";
import path from "path";
import {
  emptyStore,
  type Application,
  type ApplicationStatus,
  type AuditLog,
  type ContactStatus,
  type ContactSubmission,
  type OmnqorDataStore,
  type Project,
  type User,
} from "@/lib/db/schema";
import { createId } from "@/lib/security/hash";

const DEFAULT_PROJECTS: Project[] = [
  {
    id: "proj_platform_foundation",
    slug: "platform-foundation",
    title: "OMNQOR Platform Foundation",
    summary:
      "Core architecture for the OMNQOR developer collaboration platform—profiles, skills, projects, and team formation.",
    description:
      "Platform Foundation is an internal concept under OMNQOR Systems. It defines the primitives for Network and future collaboration tools: developer profiles, skill graphs, project spaces, team formation, and moderation. Status: concept — not a public product release.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Supabase"],
    status: "concept",
    coverImage: null,
    isPublic: true,
    isConcept: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

function dataPath() {
  // On Vercel/serverless the app filesystem is read-only; persist under /tmp.
  // Without Supabase this store is ephemeral across cold starts — suitable for demos.
  const onServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
  const fallback = onServerless ? "/tmp/omnqor-data" : ".data";
  const root = process.cwd();
  const dirName = process.env.DATA_DIR || fallback;
  const dir = path.isAbsolute(dirName)
    ? dirName
    : path.join(/*turbopackIgnore: true*/ root, dirName);
  return {
    dir,
    file: path.join(/*turbopackIgnore: true*/ dir, "store.json"),
  };
}

async function ensureStore(): Promise<OmnqorDataStore> {
  const { dir, file } = dataPath();
  await fs.mkdir(/*turbopackIgnore: true*/ dir, { recursive: true });
  try {
    const raw = await fs.readFile(/*turbopackIgnore: true*/ file, "utf8");
    const parsed = JSON.parse(raw) as OmnqorDataStore;
    if (!parsed.projects?.length) {
      parsed.projects = DEFAULT_PROJECTS;
      await persist(parsed);
    }
    return parsed;
  } catch {
    const store = emptyStore();
    store.projects = DEFAULT_PROJECTS;
    await persist(store);
    return store;
  }
}

async function persist(store: OmnqorDataStore) {
  const { dir, file } = dataPath();
  await fs.mkdir(/*turbopackIgnore: true*/ dir, { recursive: true });
  const tmp = `${file}.tmp`;
  await fs.writeFile(
    /*turbopackIgnore: true*/ tmp,
    JSON.stringify(store, null, 2),
    "utf8",
  );
  await fs.rename(/*turbopackIgnore: true*/ tmp, file);
}

export async function createApplication(
  input: Omit<
    Application,
    "id" | "status" | "internalNotes" | "createdAt" | "updatedAt"
  >,
): Promise<Application> {
  const store = await ensureStore();
  const now = new Date().toISOString();
  const record: Application = {
    id: createId("app"),
    ...input,
    status: "new",
    internalNotes: null,
    createdAt: now,
    updatedAt: now,
  };
  store.applications.unshift(record);
  await persist(store);
  return record;
}

export async function createContactSubmission(
  input: Omit<
    ContactSubmission,
    "id" | "status" | "internalNotes" | "createdAt" | "updatedAt"
  >,
): Promise<ContactSubmission> {
  const store = await ensureStore();
  const now = new Date().toISOString();
  const record: ContactSubmission = {
    id: createId("contact"),
    ...input,
    status: "new",
    internalNotes: null,
    createdAt: now,
    updatedAt: now,
  };
  store.contactSubmissions.unshift(record);
  await persist(store);
  return record;
}

export async function listApplications(filters?: {
  status?: ApplicationStatus;
  q?: string;
}): Promise<Application[]> {
  const store = await ensureStore();
  let items = store.applications;
  if (filters?.status) {
    items = items.filter((a) => a.status === filters.status);
  }
  if (filters?.q) {
    const q = filters.q.toLowerCase();
    items = items.filter(
      (a) =>
        a.fullName.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.role.toLowerCase().includes(q) ||
        a.skills.toLowerCase().includes(q),
    );
  }
  return items;
}

export async function getApplication(id: string) {
  const store = await ensureStore();
  return store.applications.find((a) => a.id === id) ?? null;
}

export async function updateApplication(
  id: string,
  patch: Partial<Pick<Application, "status" | "internalNotes">>,
): Promise<Application | null> {
  const store = await ensureStore();
  const idx = store.applications.findIndex((a) => a.id === id);
  if (idx < 0) return null;
  const updated: Application = {
    ...store.applications[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  store.applications[idx] = updated;
  await persist(store);
  return updated;
}

export async function listContacts(filters?: {
  status?: ContactStatus;
  q?: string;
}): Promise<ContactSubmission[]> {
  const store = await ensureStore();
  let items = store.contactSubmissions;
  if (filters?.status) {
    items = items.filter((c) => c.status === filters.status);
  }
  if (filters?.q) {
    const q = filters.q.toLowerCase();
    items = items.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q),
    );
  }
  return items;
}

export async function getContact(id: string) {
  const store = await ensureStore();
  return store.contactSubmissions.find((c) => c.id === id) ?? null;
}

export async function updateContact(
  id: string,
  patch: Partial<Pick<ContactSubmission, "status" | "internalNotes">>,
): Promise<ContactSubmission | null> {
  const store = await ensureStore();
  const idx = store.contactSubmissions.findIndex((c) => c.id === id);
  if (idx < 0) return null;
  const updated: ContactSubmission = {
    ...store.contactSubmissions[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  store.contactSubmissions[idx] = updated;
  await persist(store);
  return updated;
}

export async function listPublicProjects(): Promise<Project[]> {
  const store = await ensureStore();
  return store.projects.filter((p) => p.isPublic);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const store = await ensureStore();
  return store.projects.find((p) => p.slug === slug && p.isPublic) ?? null;
}

export async function listAllProjects(): Promise<Project[]> {
  const store = await ensureStore();
  return store.projects;
}

export async function listUsers(): Promise<User[]> {
  const store = await ensureStore();
  return store.users;
}

export async function writeAuditLog(
  entry: Omit<AuditLog, "id" | "createdAt">,
): Promise<AuditLog> {
  const store = await ensureStore();
  const record: AuditLog = {
    id: createId("audit"),
    ...entry,
    createdAt: new Date().toISOString(),
  };
  store.auditLogs.unshift(record);
  store.auditLogs = store.auditLogs.slice(0, 1000);
  await persist(store);
  return record;
}

export async function getDashboardStats() {
  const store = await ensureStore();
  return {
    applications: store.applications.length,
    applicationsNew: store.applications.filter((a) => a.status === "new")
      .length,
    contacts: store.contactSubmissions.length,
    contactsNew: store.contactSubmissions.filter((c) => c.status === "new")
      .length,
    projects: store.projects.length,
    users: store.users.length,
  };
}

export async function resetStoreForTests() {
  const store = emptyStore();
  store.projects = DEFAULT_PROJECTS.map((p) => ({ ...p }));
  await persist(store);
}
