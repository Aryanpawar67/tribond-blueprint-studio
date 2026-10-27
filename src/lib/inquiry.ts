import { z } from "zod";

export type Inquiry = { name: string; email: string; company?: string; message: string };

export function validateInquiry(d: Partial<Inquiry>) {
  const e: Partial<Record<keyof Inquiry, string>> = {};
  if (!d.name?.trim()) e.name = "Please enter your name.";
  if (!d.email?.trim()) e.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = "Please enter a valid email, like name@company.com.";
  if (!d.message || d.message.trim().length < 20) e.message = "Please describe your project in at least 20 characters.";
  return e;
}

// Shared, client-safe submission contract. The /api/public/inquiries server
// route re-enforces this schema before anything is stored.
export const inquirySubmissionSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  company: z
    .preprocess((v) => (typeof v === "string" && v.trim() !== "" ? v.trim() : undefined), z.string().max(100).optional()),
  message: z.string().trim().min(20).max(2000),
  // Honeypot: real visitors never fill this in. Non-empty means bot.
  company_website: z.string().optional(),
});
