import { getEnv } from "@/lib/env";
import { jsonError, jsonOk, getClientIp } from "@/lib/api";
import { contactSchema } from "@/lib/validation/forms";
import { rateLimit } from "@/lib/security/rate-limit";
import { looksLikeSpam } from "@/lib/security/spam";
import { hashIp } from "@/lib/security/hash";
import {
  createContactSubmission,
  writeAuditLog,
} from "@/lib/store/local-store";
import { sendNotificationEmail } from "@/lib/email/resend";

export async function POST(request: Request) {
  const env = getEnv();
  const ip = getClientIp(request);
  const limited = rateLimit(
    `contact:${ip}`,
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

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Validation failed.", 400, parsed.error.flatten());
  }

  const data = parsed.data;
  if (
    looksLikeSpam({
      email: data.email,
      message: data.message,
      website: data.website,
    })
  ) {
    return jsonError("Unable to process submission.", 400);
  }

  try {
    const record = await createContactSubmission({
      category: data.category,
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      ipHash: hashIp(ip),
      userAgent: request.headers.get("user-agent"),
    });

    await writeAuditLog({
      actorId: null,
      actorEmail: data.email,
      action: "contact.create",
      entityType: "contact_submission",
      entityId: record.id,
      metadata: { category: data.category },
      ipHash: hashIp(ip),
    });

    await sendNotificationEmail({
      subject: `Contact: ${data.subject}`,
      replyTo: data.email,
      html: `<p>New contact inquiry (${data.category})</p><p><strong>${data.name}</strong> (${data.email})</p><p>${data.message}</p><p>ID: ${record.id}</p>`,
    });

    return jsonOk({ id: record.id });
  } catch (error) {
    console.error("contact create failed", error);
    return jsonError("Failed to store message.", 500);
  }
}
