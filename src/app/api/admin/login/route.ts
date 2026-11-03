import { jsonError, jsonOk, getClientIp } from "@/lib/api";
import { adminLoginSchema } from "@/lib/validation/forms";
import { rateLimit } from "@/lib/security/rate-limit";
import { hashIp } from "@/lib/security/hash";
import {
  createAdminSessionToken,
  setAdminSessionCookie,
  verifyAdminPassword,
} from "@/lib/auth/session";
import { hasAdminCredentials } from "@/lib/env";
import { writeAuditLog } from "@/lib/store/local-store";

export async function POST(request: Request) {
  if (!hasAdminCredentials()) {
    return jsonError(
      "Admin authentication is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD_HASH, and SESSION_SECRET.",
      503,
    );
  }

  const ip = getClientIp(request);
  const limited = rateLimit(`admin-login:${ip}`, 5, 60_000);
  if (!limited.success) {
    return jsonError("Too many login attempts.", 429);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid JSON body.", 400);
  }

  const parsed = adminLoginSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Invalid credentials payload.", 400);
  }

  const ok = await verifyAdminPassword(
    parsed.data.email,
    parsed.data.password,
  );
  if (!ok) {
    await writeAuditLog({
      actorId: null,
      actorEmail: parsed.data.email,
      action: "admin.login_failed",
      entityType: "session",
      entityId: null,
      metadata: null,
      ipHash: hashIp(ip),
    });
    return jsonError("Invalid email or password.", 401);
  }

  const token = await createAdminSessionToken(parsed.data.email);
  await setAdminSessionCookie(token);
  await writeAuditLog({
    actorId: null,
    actorEmail: parsed.data.email,
    action: "admin.login",
    entityType: "session",
    entityId: null,
    metadata: null,
    ipHash: hashIp(ip),
  });

  return jsonOk({ role: "admin" });
}
