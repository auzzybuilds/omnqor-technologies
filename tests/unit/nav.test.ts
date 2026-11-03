import { describe, expect, it } from "vitest";
import { navLinks } from "@/lib/brand";

describe("navigation model", () => {
  it("includes required public routes", () => {
    const hrefs = navLinks.map((l) => l.href);
    expect(hrefs).toEqual(
      expect.arrayContaining([
        "/about",
        "/ecosystem",
        "/projects",
        "/build",
        "/careers",
        "/contact",
      ]),
    );
  });

  it("does not expose admin in public nav", () => {
    expect(navLinks.some((l) => l.href.startsWith("/admin"))).toBe(false);
  });
});
