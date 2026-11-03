import { describe, expect, it } from "vitest";
import {
  createAdminSessionToken,
  verifyAdminSessionToken,
} from "@/lib/auth/session";

describe("admin session tokens", () => {
  it("round-trips a signed admin session", async () => {
    const token = await createAdminSessionToken("admin@omnqor.test");
    const session = await verifyAdminSessionToken(token);
    expect(session?.email).toBe("admin@omnqor.test");
    expect(session?.role).toBe("admin");
  });

  it("rejects tampered tokens", async () => {
    const token = await createAdminSessionToken("admin@omnqor.test");
    const session = await verifyAdminSessionToken(token + "x");
    expect(session).toBeNull();
  });
});
