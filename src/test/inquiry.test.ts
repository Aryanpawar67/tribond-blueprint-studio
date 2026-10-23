import { describe, expect, it } from "vitest";
import { validateInquiry } from "@/lib/inquiry";
import { SITE } from "@/lib/site";

describe("published company contact details", () => {
  it("uses the supplied contact email", () => {
    expect(SITE.email).toBe("tribondinnovations@gmail.com");
  });

  it("uses the supplied contact phone number", () => {
    expect(SITE.phone).toBe("+91 9021044679");
  });

  it("uses the supplied company location", () => {
    expect(SITE.location).toBe("Pune, Maharashtra");
  });
});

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
