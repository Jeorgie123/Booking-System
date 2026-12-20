import { describe, expect, it } from "vitest";
import { AppError } from "@/lib/errors";

//Automatic checks you can return in a second
describe("AppError", () => {
  it("keeps the message and status", () => {
    const err = new AppError("Court not found", 404);

    expect(err.message).toBe("Court not found");
    expect(err.status).toBe(404);
  });

  it("is a real Error with the name AppError", () => {
    const err = new AppError("Slot no longer available", 409);

    expect(err).toBeInstanceOf(Error);
    expect(err).toBeInstanceOf(AppError);
    expect(err.name).toBe("AppError");
  });
});
