import { describe, expect, it } from "vitest";
import { inquirySubmissionSchema, validateInquiry } from "@/lib/inquiry";
import { SITE } from "@/lib/site";

describe("published company contact details", () => {
  it("uses the supplied contact email", () => {
    expect(SITE.email).toBe("rennexainnovations@gmail.com");
  });

  it("uses the supplied company name", () => {
    expect(SITE.legalName).toBe("RENNEXA INNOVATIONS LLP");
  });

  it("uses the tagline shown in the supplied logo", () => {
    expect(SITE.tagline).toBe("Building Intelligent Solutions. Creating Real-World Impact.");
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

describe("inquirySubmissionSchema", () => {
  const valid = { name: "Asha", email: "asha@example.com", message: "We need a customer portal built." };
  it("accepts a valid submission", () => {
    expect(inquirySubmissionSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an invalid email", () => {
    expect(inquirySubmissionSchema.safeParse({ ...valid, email: "nope" }).success).toBe(false);
  });
  it("rejects a message shorter than 20 characters", () => {
    expect(inquirySubmissionSchema.safeParse({ ...valid, message: "too short" }).success).toBe(false);
  });
  it("rejects over-length fields", () => {
    expect(inquirySubmissionSchema.safeParse({ ...valid, name: "x".repeat(101) }).success).toBe(false);
    expect(inquirySubmissionSchema.safeParse({ ...valid, message: "x".repeat(2001) }).success).toBe(false);
  });
  it("allows an empty company field", () => {
    expect(inquirySubmissionSchema.safeParse({ ...valid, company: "" }).success).toBe(true);
  });
});
