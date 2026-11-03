import { Resend } from "resend";
import { getEnv, hasEmailConfig } from "@/lib/env";
import { brand } from "@/lib/brand";

export async function sendNotificationEmail(input: {
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<{ sent: boolean; reason?: string }> {
  const env = getEnv();
  if (!hasEmailConfig(env)) {
    return {
      sent: false,
      reason:
        "Email is not configured. Set RESEND_API_KEY and EMAIL_FROM to enable delivery.",
    };
  }

  const resend = new Resend(env.RESEND_API_KEY);
  const to = env.CONTACT_TO_EMAIL ?? env.ADMIN_EMAIL;
  if (!to) {
    return { sent: false, reason: "No recipient email configured." };
  }

  await resend.emails.send({
    from: env.EMAIL_FROM!,
    to,
    subject: `[${brand.shortName}] ${input.subject}`,
    html: input.html,
    replyTo: input.replyTo,
  });

  return { sent: true };
}
