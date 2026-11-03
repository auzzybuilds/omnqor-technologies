import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { compare } from "bcryptjs";
import { getEnv, hasAdminCredentials } from "@/lib/env";

export const SESSION_COOKIE = "omnqor_admin_session";

export type AdminSession = {
  sub: string;
  email: string;
  role: "admin";
};

function getSecret() {
  const env = getEnv();
  if (!env.SESSION_SECRET) {
    throw new Error("SESSION_SECRET is not configured");
  }
  return new TextEncoder().encode(env.SESSION_SECRET);
}

export async function createAdminSessionToken(
  email: string,
): Promise<string> {
  return new SignJWT({ email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(email)
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(getSecret());
}

export async function verifyAdminSessionToken(
  token: string,
): Promise<AdminSession | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    if (payload.role !== "admin" || typeof payload.email !== "string") {
      return null;
    }
    return {
      sub: String(payload.sub ?? payload.email),
      email: payload.email,
      role: "admin",
    };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  if (!hasAdminCredentials()) return null;
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifyAdminSessionToken(token);
}

export async function requireAdminSession(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    throw new Error("UNAUTHORIZED");
  }
  return session;
}

export async function setAdminSessionCookie(token: string) {
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export async function clearAdminSessionCookie() {
  const jar = await cookies();
  jar.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function verifyAdminPassword(
  email: string,
  password: string,
): Promise<boolean> {
  const env = getEnv();
  if (!hasAdminCredentials(env)) return false;
  if (email.toLowerCase() !== env.ADMIN_EMAIL!.toLowerCase()) return false;
  return compare(password, env.ADMIN_PASSWORD_HASH!);
}
