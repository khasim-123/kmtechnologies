/* =====================================================================
   LIVE APPS: the apps we have published on the Play Store / App Store.

   HOW TO ADD AN APP
   1. Put the app's icon (and optionally one screenshot) in
      src/assets/apps/  e.g.  src/assets/apps/foodhub-icon.png
   2. Copy one block below, fill it in, and REMOVE `sample: true`.
   3. Push to GitHub: the site updates by itself.

   Blocks marked `sample: true` are placeholders and are never shown.
   The section stays hidden until at least one real app is listed.

   Only list apps KM Technologies built, and only show a client's name
   if the client has agreed to it.
   ===================================================================== */

export interface LiveApp {
  /** App name as it appears in the store. */
  name: string;
  /** Short category, e.g. "Restaurant POS", "Clinic booking". */
  category: string;
  /** One or two sentences: what the app does and for whom. */
  description: string;
  /** Full Google Play link (https://play.google.com/store/apps/details?id=...). */
  playStore?: string;
  /** Full App Store link, if it is also on iOS. */
  appStore?: string;
  /** Website or web-app link, if there is one. */
  website?: string;
  /** File name of the icon in src/assets/apps/ (square, at least 256×256). */
  icon?: string;
  /** File name of a phone screenshot in src/assets/apps/ (portrait). */
  screenshot?: string;
  /** Client name: only with the client's permission. */
  client?: string;
  /** Up to 3 short tags, e.g. ["Android", "Admin panel"]. */
  tags?: string[];
  /** Card accent colour (any CSS colour). Optional. */
  color?: string;
  /** Placeholder: shown only in local preview, never on the live site. */
  sample?: boolean;
}

export const LIVE_APPS: LiveApp[] = [
  {
    sample: true,
    name: "Your App Name",
    category: "Restaurant POS",
    description: "Orders, tables, billing and a kitchen display for restaurants. Replace this with your real app.",
    playStore: "https://play.google.com/store/apps/details?id=com.example.app",
    tags: ["Android", "Tablet", "Admin panel"],
    color: "#F97316",
  },
  {
    sample: true,
    name: "Your App Name",
    category: "Clinic booking",
    description: "Patients book appointments and get reminders; the clinic manages queues from a web dashboard.",
    playStore: "https://play.google.com/store/apps/details?id=com.example.app",
    appStore: "https://apps.apple.com/app/id000000000",
    tags: ["Android", "iOS", "Web dashboard"],
    color: "#0EA5E9",
  },
  {
    sample: true,
    name: "Your App Name",
    category: "Field sales",
    description: "Sales staff log visits and orders on the go, with live reports for managers.",
    playStore: "https://play.google.com/store/apps/details?id=com.example.app",
    tags: ["Android", "Offline mode"],
    color: "#8B5CF6",
  },
  {
    sample: true,
    name: "Your App Name",
    category: "Education",
    description: "Classes, attendance, homework and fee reminders for a school or coaching centre.",
    playStore: "https://play.google.com/store/apps/details?id=com.example.app",
    tags: ["Android", "Parents app"],
    color: "#10B981",
  },
];
