import { jsonError, jsonOk, getClientIp } from "@/lib/api";
import { getAdminSession } from "@/lib/auth/session";
import { applicationStatusUpdateSchema } from "@/lib/validation/forms";
import {
  getApplication,
  updateApplication,
  writeAuditLog,
} from "@/lib/store/local-store";
import { hashIp } from "@/lib/security/hash";

type Props = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Props) {
  const session = await getAdminSession();
  if (!session) return jsonError("Unauthorized", 401);
  const { id } = await params;
  const item = await getApplication(id);
  if (!item) return jsonError("Not found", 404);
  return jsonOk(item);
}

export async function PATCH(request: Request, { params }: Props) {
  const session = await getAdminSession();
  if (!session) return jsonError("Unauthorized", 401);

  const { id } = await params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid JSON body.", 400);
  }

  const parsed = applicationStatusUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Validation failed.", 400, parsed.error.flatten());
  }

  const updated = await updateApplication(id, parsed.data);
  if (!updated) return jsonError("Not found", 404);

  await writeAuditLog({
    actorId: null,
    actorEmail: session.email,
    action: "application.update",
    entityType: "application",
    entityId: id,
    metadata: parsed.data,
    ipHash: hashIp(getClientIp(request)),
  });

  return jsonOk(updated);
}
