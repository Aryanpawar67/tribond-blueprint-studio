export type Inquiry = { name: string; email: string; company?: string; message: string };

export function validateInquiry(d: Partial<Inquiry>) {
  const e: Partial<Record<keyof Inquiry, string>> = {};
  if (!d.name?.trim()) e.name = "Please enter your name.";
  if (!d.email?.trim()) e.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = "Please enter a valid email, like name@company.com.";
  if (!d.message || d.message.trim().length < 20) e.message = "Please describe your project in at least 20 characters.";
  return e;
}
