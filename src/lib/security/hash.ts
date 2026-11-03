import { createHash, randomBytes } from "crypto";

export function hashIp(ip: string | null | undefined): string | null {
  if (!ip) return null;
  const salt = process.env.SESSION_SECRET?.slice(0, 16) ?? "omnqor-ip-salt";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

export function createId(prefix?: string): string {
  const id = randomBytes(16).toString("hex");
  return prefix ? `${prefix}_${id}` : id;
}
