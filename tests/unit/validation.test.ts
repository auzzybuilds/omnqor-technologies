import { describe, expect, it } from "vitest";
import {
  applicationSchema,
  contactSchema,
  adminLoginSchema,
} from "@/lib/validation/forms";

describe("applicationSchema", () => {
  it("accepts a valid application", () => {
    const result = applicationSchema.safeParse({
      fullName: "Ada Lovelace",
      email: "ada@example.com",
      role: "Software Engineer",
      experienceLevel: "5–10 years",
      skills: "TypeScript, systems design",
      portfolioUrl: "https://github.com/ada",
      linkedinUrl: "",
      introduction:
        "I build reliable platforms and care about clear architecture.",
      motivation:
        "I want to help construct the OMNQOR ecosystem with engineering rigor.",
      website: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects short introductions", () => {
    const result = applicationSchema.safeParse({
      fullName: "Ada",
      email: "ada@example.com",
      role: "Software Engineer",
      experienceLevel: "5–10 years",
      skills: "TS",
      introduction: "too short",
      motivation: "also too short for validation requirements here",
    });
    expect(result.success).toBe(false);
  });
});

describe("contactSchema", () => {
  it("accepts a valid contact payload", () => {
    const result = contactSchema.safeParse({
      category: "Business partnership",
      name: "Grace Hopper",
      email: "grace@example.com",
      subject: "Partnership inquiry",
      message: "We would like to discuss a technical collaboration opportunity.",
    });
    expect(result.success).toBe(true);
  });
});

describe("adminLoginSchema", () => {
  it("requires a password of at least 8 characters", () => {
    expect(
      adminLoginSchema.safeParse({
        email: "admin@omnqor.com",
        password: "short",
      }).success,
    ).toBe(false);
  });
});
