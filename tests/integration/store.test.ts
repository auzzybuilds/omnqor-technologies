import { describe, expect, it, beforeEach } from "vitest";
import {
  createApplication,
  createContactSubmission,
  getDashboardStats,
  listApplications,
  resetStoreForTests,
  updateApplication,
} from "@/lib/store/local-store";

describe("local store", () => {
  beforeEach(async () => {
    await resetStoreForTests();
  });

  it("creates and lists applications", async () => {
    const created = await createApplication({
      fullName: "Test Engineer",
      email: "test@example.com",
      role: "Backend Developer",
      experienceLevel: "3–5 years",
      skills: "Go, PostgreSQL",
      portfolioUrl: null,
      linkedinUrl: null,
      introduction: "Backend engineer focused on APIs.",
      motivation: "Want to contribute to OMNQOR Systems.",
      ipHash: null,
      userAgent: "vitest",
    });

    expect(created.id).toBeTruthy();
    expect(created.status).toBe("new");

    const listed = await listApplications({ status: "new" });
    expect(listed.some((a) => a.id === created.id)).toBe(true);

    const updated = await updateApplication(created.id, {
      status: "reviewing",
      internalNotes: "Promising",
    });
    expect(updated?.status).toBe("reviewing");
  });

  it("creates contact submissions and updates dashboard stats", async () => {
    await createContactSubmission({
      category: "General",
      name: "Visitor",
      email: "visitor@example.com",
      subject: "Hello",
      message: "Learning more about OMNQOR Technologies.",
      ipHash: null,
      userAgent: "vitest",
    });

    const stats = await getDashboardStats();
    expect(stats.contacts).toBeGreaterThanOrEqual(1);
    expect(stats.projects).toBeGreaterThanOrEqual(1);
  });
});
