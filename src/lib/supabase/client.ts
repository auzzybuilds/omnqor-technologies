import { createBrowserClient } from "@supabase/ssr";
import { hasSupabaseConfig, getEnv } from "@/lib/env";

export function createClient() {
  const env = getEnv();
  if (!hasSupabaseConfig(env)) {
    throw new Error("Supabase is not configured");
  }
  return createBrowserClient(
    env.NEXT_PUBLIC_SUPABASE_URL!,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
