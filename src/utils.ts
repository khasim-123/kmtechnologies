export const scrollToSection = (id: string) =>
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

export const PHONE_RE = /^[6-9]\d{9}$/;

export function normalisePhone(raw: string): string {
  return raw.replace(/\s+/g, "").replace(/^\+91/, "").replace(/^0/, "");
}
