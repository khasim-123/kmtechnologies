import type { AuthResponse } from "./api";

const TOKEN_KEY = "km-token";
const USER_KEY  = "km-user";

export type UserRole = "Student" | "Faculty" | "Admin" | "CollegeAdmin";

export interface AuthUser { id: string; name: string; email: string; role: UserRole; }

export const TRAINER_ROLES: UserRole[] = ["Faculty", "Admin", "CollegeAdmin"];
export const ADMIN_ROLES:   UserRole[] = ["Admin"];

export function saveAuth(res: AuthResponse) {
  try {
    localStorage.setItem(TOKEN_KEY, res.token);
    localStorage.setItem(USER_KEY, JSON.stringify({ id: res.id, name: res.name, email: res.email, role: res.role }));
  } catch {}
}

export function getUser(): AuthUser | null {
  try {
    const s = localStorage.getItem(USER_KEY);
    return s ? JSON.parse(s) : null;
  } catch { return null; }
}

export function getToken(): string | null {
  try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
}

export function clearAuth() {
  try { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(USER_KEY); } catch {}
}

export function isLoggedIn(): boolean { return !!getToken() && !!getUser(); }

export function isTrainer():  boolean { return TRAINER_ROLES.includes(getUser()?.role as UserRole); }
export function isAdmin():    boolean { return ADMIN_ROLES.includes(getUser()?.role as UserRole);   }

export const ROLE_LABELS: Record<UserRole, { label: string; color: string; bg: string }> = {
  Student:      { label: "Student",       color: "#1D4ED8", bg: "#EFF6FF" },
  Faculty:      { label: "Trainer",       color: "#166534", bg: "#F0FDF4" },
  Admin:        { label: "Admin",         color: "#6D28D9", bg: "#F5F3FF" },
  CollegeAdmin: { label: "College Admin", color: "#B45309", bg: "#FFF7ED" },
};
