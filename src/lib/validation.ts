export const NEED_IDS = ["refresh", "booking", "ecommerce", "app", "marketing"] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s().-]+$/;

export type ContactKind = "email" | "phone";

/** Returns "email" or "phone" when the value is a valid email address or phone number, otherwise null. */
export function contactKind(value: string): ContactKind | null {
  const v = value.trim();
  if (!v) return null;
  if (v.includes("@")) return EMAIL_RE.test(v) ? "email" : null;
  if (!PHONE_RE.test(v)) return null;
  const digits = v.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15 ? "phone" : null;
}
