"use server";

import { redirect } from "next/navigation";
import { clearAdminSessionCookie, getAdminSession } from "@/lib/auth/session";
import { writeAuditLog } from "@/lib/store/local-store";

export async function logoutAdmin() {
  const session = await getAdminSession();
  await clearAdminSessionCookie();
  if (session) {
    await writeAuditLog({
      actorId: null,
      actorEmail: session.email,
      action: "admin.logout",
      entityType: "session",
      entityId: null,
      metadata: null,
      ipHash: null,
    });
  }
  redirect("/admin/login");
}
