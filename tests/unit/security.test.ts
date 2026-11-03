import { describe, expect, it, beforeEach } from "vitest";
import {
  clearRateLimitBuckets,
  rateLimit,
} from "@/lib/security/rate-limit";
import { looksLikeSpam } from "@/lib/security/spam";
import { hashIp } from "@/lib/security/hash";

describe("rateLimit", () => {
  beforeEach(() => clearRateLimitBuckets());

  it("allows requests under the limit and blocks after", () => {
    expect(rateLimit("k", 2, 60_000).success).toBe(true);
    expect(rateLimit("k", 2, 60_000).success).toBe(true);
    expect(rateLimit("k", 2, 60_000).success).toBe(false);
  });
});

describe("looksLikeSpam", () => {
  it("flags honeypot fills", () => {
    expect(looksLikeSpam({ website: "http://spam.test", message: "hi" })).toBe(
      true,
    );
  });

  it("allows ordinary messages", () => {
    expect(
      looksLikeSpam({
        email: "person@example.com",
        message: "Interested in collaborating on infrastructure work.",
        website: "",
      }),
    ).toBe(false);
  });
});

describe("hashIp", () => {
  it("returns null for empty input", () => {
    expect(hashIp(undefined)).toBeNull();
  });

  it("hashes consistently", () => {
    expect(hashIp("1.2.3.4")).toEqual(hashIp("1.2.3.4"));
  });
});
