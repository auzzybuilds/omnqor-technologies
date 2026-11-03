import { z } from "zod";

const emptyToUndefined = (value: unknown) =>
  value === "" || value === undefined || value === null ? undefined : value;

const optionalUrl = z.preprocess(emptyToUndefined, z.string().url().optional());
const optionalString = z.preprocess(
  emptyToUndefined,
  z.string().min(1).optional(),
);
const optionalSecret = z.preprocess(
  emptyToUndefined,
  z.string().min(32).optional(),
);
const optionalHash = z.preprocess(
  emptyToUndefined,
  z.string().min(10).optional(),
);
const optionalEmail = z.preprocess(
  emptyToUndefined,
  z.string().email().optional(),
);

const serverSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  NEXT_PUBLIC_SITE_URL: optionalUrl,
  NEXT_PUBLIC_SUPABASE_URL: optionalUrl,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: optionalString,
  SUPABASE_SERVICE_ROLE_KEY: optionalString,
  DATABASE_URL: optionalString,
  SESSION_SECRET: optionalSecret,
  ADMIN_EMAIL: optionalEmail,
  ADMIN_PASSWORD_HASH: optionalHash,
  RESEND_API_KEY: optionalString,
  EMAIL_FROM: optionalString,
  CONTACT_TO_EMAIL: optionalEmail,
  RATE_LIMIT_WINDOW_MS: z.coerce.number().positive().default(60_000),
  RATE_LIMIT_MAX: z.coerce.number().positive().default(10),
  DATA_DIR: z.string().default(".data"),
});

export type ServerEnv = z.infer<typeof serverSchema>;

let cached: ServerEnv | null = null;

export function getEnv(): ServerEnv {
  if (cached) return cached;
  const parsed = serverSchema.safeParse(process.env);
  if (!parsed.success) {
    console.error("Invalid environment configuration", parsed.error.flatten());
    throw new Error("Invalid environment configuration");
  }
  cached = parsed.data;
  return cached;
}

export function hasSupabaseConfig(env: ServerEnv = getEnv()) {
  return Boolean(
    env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export function hasAdminCredentials(env: ServerEnv = getEnv()) {
  return Boolean(
    env.ADMIN_EMAIL && env.ADMIN_PASSWORD_HASH && env.SESSION_SECRET,
  );
}

export function hasEmailConfig(env: ServerEnv = getEnv()) {
  return Boolean(env.RESEND_API_KEY && env.EMAIL_FROM);
}
