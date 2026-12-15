import { describe, expect, it } from "vitest";

import { waitlistSchema } from "@/lib/waitlist";

describe("waitlist input", () => {
  it("accepts an email for each audience and normalises it", () => {
    for (const audience of ["pupil", "student", "parent", "university"]) {
      const parsed = waitlistSchema.parse({ email: "  Ayan@Example.com ", audience });
      expect(parsed.email).toBe("ayan@example.com");
    }
  });

  it("rejects a malformed email and an unknown audience", () => {
    expect(waitlistSchema.safeParse({ email: "ayan@", audience: "student" }).success).toBe(false);
    expect(waitlistSchema.safeParse({ email: "a@b.az", audience: "teacher" }).success).toBe(false);
  });
});
