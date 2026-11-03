import { jsonError, jsonOk } from "@/lib/api";
import { getAdminSession } from "@/lib/auth/session";
import { listContacts } from "@/lib/store/local-store";
import type { ContactStatus } from "@/lib/db/schema";

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) return jsonError("Unauthorized", 401);

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") as ContactStatus | null;
  const q = searchParams.get("q") ?? undefined;
  const items = await listContacts({ status: status || undefined, q });
  return jsonOk(items);
}
