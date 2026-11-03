import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/login-form";
import { getAdminSession } from "@/lib/auth/session";
import { hasAdminCredentials } from "@/lib/env";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin");

  return (
    <div className="mx-auto max-w-md space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">Admin sign in</h1>
        <p className="mt-2 text-sm text-omnqor-muted">
          Restricted to authorized administrators. Credentials are never
          hardcoded in the application.
        </p>
      </div>
      {!hasAdminCredentials() ? (
        <div className="border border-omnqor-warning/40 bg-omnqor-warning/10 px-4 py-3 text-sm text-omnqor-warning">
          Admin auth is not configured. Set{" "}
          <code className="font-mono">ADMIN_EMAIL</code>,{" "}
          <code className="font-mono">ADMIN_PASSWORD_HASH</code>, and{" "}
          <code className="font-mono">SESSION_SECRET</code> in your environment.
          See <code className="font-mono">.env.example</code>.
        </div>
      ) : (
        <Suspense
          fallback={<p className="text-sm text-omnqor-muted">Loading…</p>}
        >
          <AdminLoginForm />
        </Suspense>
      )}
    </div>
  );
}
