import { describe, expect, it } from "vitest";
import { validateInquiry } from "@/lib/inquiry";

describe("validateInquiry", () => {
  it("requires name, email and message", () => {
    expect(Object.keys(validateInquiry({}))).toEqual(["name", "email", "message"]);
  });
  it("rejects an invalid email", () => {
    expect(validateInquiry({ name: "A", email: "nope", message: "x".repeat(25) }).email).toBeDefined();
  });
  it("accepts a valid inquiry", () => {
    expect(validateInquiry({ name: "A", email: "a@b.co", message: "x".repeat(25) })).toEqual({});
  });
});
