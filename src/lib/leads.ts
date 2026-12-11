// Saves a website enquiry to the admin panel's Leads list. Fire-and-forget: the visitor's
// WhatsApp flow never waits on it or fails because of it.
const API = (import.meta.env.VITE_ADMIN_API_URL as string | undefined)?.replace(/\/+$/, "");

export interface LeadInput { name: string; phone?: string; email?: string; service?: string; message?: string }

export function saveLead(lead: LeadInput): void {
  if (!API) return;
  fetch(`${API}/api/public/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
    keepalive: true,
  }).catch(() => { /* WhatsApp is the primary channel; ignore network errors */ });
}
