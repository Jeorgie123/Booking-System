import { describe, expect, it } from "vitest";
import { AppError } from "@/lib/errors";
import { hasRole, requireRole } from "@/utils/requireRole";
import type { SessionUser } from "@/utils/requireSession";

function makeUser(role: SessionUser["role"]): SessionUser {
  return { id: "u1", name: "Test", email: "test@example.com", role };
}

describe("hasRole", () => {
  it("lets each role do what it is allowed to", () => {
    expect(hasRole(makeUser("customer"), "customer")).toBe(true);
    expect(hasRole(makeUser("staff"), "staff")).toBe(true);
    expect(hasRole(makeUser("admin"), "staff")).toBe(true);
  });

  it("blocks roles that are too low", () => {
    expect(hasRole(makeUser("customer"), "staff")).toBe(false);
    expect(hasRole(makeUser("staff"), "admin")).toBe(false);
  });
});

describe("requireRole", () => {
  it("throws a 403 AppError when the role is too low", () => {
    expect(() => requireRole(makeUser("customer"), "admin")).toThrow(AppError);

    try {
      requireRole(makeUser("customer"), "admin");
    } catch (err) {
      expect((err as AppError).status).toBe(403);
    }
  });

  it("does not throw when the role is high enough", () => {
    expect(() => requireRole(makeUser("admin"), "admin")).not.toThrow();
  });
});
