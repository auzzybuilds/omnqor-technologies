import { getEnv } from "@/lib/env";
import { jsonError, jsonOk, getClientIp } from "@/lib/api";
import {
  applicationSchema,
  normalizeOptionalUrl,
} from "@/lib/validation/forms";
import { rateLimit } from "@/lib/security/rate-limit";
import { looksLikeSpam } from "@/lib/security/spam";
import { hashIp } from "@/lib/security/hash";
import { createApplication, writeAuditLog } from "@/lib/store/local-store";
import { sendNotificationEmail } from "@/lib/email/resend";

export async function POST(request: Request) {
  const env = getEnv();
  const ip = getClientIp(request);
  const limited = rateLimit(
    `applications:${ip}`,
    env.RATE_LIMIT_MAX,
    env.RATE_LIMIT_WINDOW_MS,
  );
  if (!limited.success) {
    return jsonError("Too many requests. Please try again later.", 429);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid JSON body.", 400);
  }

  const parsed = applicationSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Validation failed.", 400, parsed.error.flatten());
  }

  const data = parsed.data;
  if (
    looksLikeSpam({
      email: data.email,
      message: `${data.introduction} ${data.motivation}`,
      website: data.website,
    })
  ) {
    return jsonError("Unable to process submission.", 400);
  }

  try {
    const record = await createApplication({
      fullName: data.fullName,
      email: data.email,
      role: data.role,
      experienceLevel: data.experienceLevel,
      skills: data.skills,
      portfolioUrl: normalizeOptionalUrl(data.portfolioUrl),
      linkedinUrl: normalizeOptionalUrl(data.linkedinUrl),
      introduction: data.introduction,
      motivation: data.motivation,
      ipHash: hashIp(ip),
      userAgent: request.headers.get("user-agent"),
    });

    await writeAuditLog({
      actorId: null,
      actorEmail: data.email,
      action: "application.create",
      entityType: "application",
      entityId: record.id,
      metadata: { role: data.role },
      ipHash: hashIp(ip),
    });

    await sendNotificationEmail({
      subject: `New application from ${data.fullName}`,
      replyTo: data.email,
      html: `<p>New OMNQOR application</p><p><strong>${data.fullName}</strong> (${data.email})</p><p>Role: ${data.role}</p><p>ID: ${record.id}</p>`,
    });

    return jsonOk({ id: record.id });
  } catch (error) {
    console.error("application create failed", error);
    return jsonError("Failed to store application.", 500);
  }
}
