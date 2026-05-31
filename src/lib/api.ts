const BASE = "http://localhost:5000/api";

function getToken(): string | null {
  try { return localStorage.getItem("km-token"); } catch { return null; }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: `HTTP ${res.status}` }));
    throw new Error(err.message ?? `HTTP ${res.status}`);
  }

  const text = await res.text();
  return text ? JSON.parse(text) : ({} as T);
}

// ── Auth ──────────────────────────────────────────
export interface AuthResponse { token: string; id: string; name: string; email: string; role: string; }
export interface MeResponse   { id: string; name: string; email: string; role: string; phone?: string; college?: string; branch?: string; year?: string; }

export const authApi = {
  register: (name: string, email: string, password: string) =>
    request<AuthResponse>("/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) }),
  login: (email: string, password: string) =>
    request<AuthResponse>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  me: () => request<MeResponse>("/auth/me"),
};

// ── Courses ───────────────────────────────────────
export const coursesApi = {
  getEnrolled:     ()                                    => request<string[]>("/courses/enrolled"),
  enroll:          (courseId: string)                    => request<{ courseId: string; enrolledAt: string }>(`/courses/${courseId}/enroll`, { method: "POST" }),
  getProgress:     (courseId: string, totalLessons: number) => request<{ courseId: string; completedLessons: string[]; totalLessons: number; completedCount: number }>(`/courses/${courseId}/progress?totalLessons=${totalLessons}`),
  completeLesson:  (courseId: string, lessonId: string)  => request<{ lessonId: string; completed: boolean }>(`/courses/${courseId}/lessons/${lessonId}/complete`, { method: "POST" }),
};

// ── Tests ─────────────────────────────────────────
export interface TestHistoryItem { testId: string; score: number; total: number; createdAt: string; }

export const testsApi = {
  submit:  (testId: string, answers: Record<string, number>) =>
    request<{ testId: string; score: number; total: number; percentage: number; date: string }>("/tests/submit", { method: "POST", body: JSON.stringify({ testId, answers }) }),
  history: () => request<TestHistoryItem[]>("/tests/history"),
};

// ── Student ───────────────────────────────────────
export interface StudentStats { enrolled: number; lessonsCompleted: number; testsTaken: number; problemsSolved: number; avgScore: number; }

export const studentApi = {
  getProfile:   ()                   => request<MeResponse>("/student/profile"),
  updateProfile: (data: Partial<MeResponse>) => request<MeResponse>("/student/profile", { method: "PUT", body: JSON.stringify(data) }),
  getResume:    ()                   => request<{ data: string }>("/student/resume"),
  saveResume:   (data: object)       => request<{ saved: boolean }>("/student/resume", { method: "PUT", body: JSON.stringify(data) }),
  getSolved:    ()                   => request<{ problemId: string; code: string; solvedAt: string }[]>("/student/solved"),
  solve:        (id: string, code: string) => request<{ problemId: string; solved: boolean }>(`/student/solve/${id}`, { method: "POST", body: JSON.stringify({ code }) }),
  getStats:     ()                   => request<StudentStats>("/student/stats"),
};

// ── Certificates ──────────────────────────────────
export interface CertificateInfo { id: string; courseId: string; courseTitle: string; certificateNumber: string; issuedAt: string; }

export const certificatesApi = {
  generate:  (courseId: string, courseTitle: string) =>
    request<CertificateInfo>(`/certificates/generate/${courseId}`, { method: "POST", body: JSON.stringify({ courseTitle }) }),
  getMy:     () => request<CertificateInfo[]>("/certificates/my"),
  getByNo:   (certNo: string) => request<{ certificateNumber: string; courseTitle: string; issuedAt: string; studentName: string }>(`/certificates/${certNo}`),
};

// ── Assignments ───────────────────────────────────
export interface AssignmentDef { id: string; title: string; description: string; type: string; createdAt: string; submission: { id: string; content: string; gitUrl?: string; grade?: number; feedback?: string; submittedAt: string } | null; }

export const assignmentsApi = {
  getByCourse:  (courseId: string) => request<AssignmentDef[]>(`/assignments/course/${courseId}`),
  submit:       (assignmentId: string, content: string, gitUrl?: string) =>
    request<{ id: string; content: string; submittedAt: string; grade: number | null }>(`/assignments/${assignmentId}/submit`, { method: "POST", body: JSON.stringify({ content, gitUrl }) }),
  getMy:        () => request<{ id: string; assignmentId: string; courseId: string; title: string; content: string; grade?: number; feedback?: string; submittedAt: string }[]>("/assignments/my"),
  trainerGetByCourse: (courseId: string) =>
    request<{ id: string; title: string; content: string; grade?: number; feedback?: string; submittedAt: string; studentName: string; studentEmail: string }[]>(`/assignments/trainer/course/${courseId}`),
  grade:        (submissionId: string, grade: number, feedback: string) =>
    request<{ id: string; grade: number; feedback: string }>(`/assignments/grade/${submissionId}`, { method: "PUT", body: JSON.stringify({ grade, feedback }) }),
  createAssignment: (courseId: string, title: string, description: string, type: string) =>
    request<{ id: string; title: string }>("/assignments/trainer/create", { method: "POST", body: JSON.stringify({ courseId, title, description, type }) }),
};

// ── Trainer ───────────────────────────────────────
export interface TrainerDashboard {
  totalStudents: number; totalEnrollments: number; totalLessons: number;
  totalTests: number; totalCerts: number; pendingGrades: number; avgScore: number;
  perCourse: { courseId: string; count: number }[];
  recentTests: { testId: string; score: number; total: number; createdAt: string; studentName: string }[];
}

export const trainerApi = {
  dashboard:      () => request<TrainerDashboard>("/trainer/dashboard"),
  students:       () => request<{ id: string; name: string; email: string; college: string; branch: string; enrolled: number; tests: number; solved: number; joinedAt: string }[]>("/trainer/students"),
  studentProgress:(id: string) => request<unknown>(`/trainer/students/${id}/progress`),
  certificates:   () => request<{ certificateNumber: string; courseTitle: string; issuedAt: string; studentName: string; studentEmail: string }[]>("/trainer/certificates"),
};

// ── Email ─────────────────────────────────────────
export const emailApi = {
  booking:     (name: string, email: string, type: string, interest: string, phone?: string, batch?: string, message?: string) =>
    request<{ sent: boolean }>("/email/booking",     { method:"POST", body:JSON.stringify({ name, email, type, interest, phone, batch, message }) }),
  leadMagnet:  (name: string, email: string, context: string) =>
    request<{ sent: boolean }>("/email/lead-magnet", { method:"POST", body:JSON.stringify({ name, email, context }) }),
  contact:     (name: string, email: string, phone: string, type: string, message: string) =>
    request<{ sent: boolean }>("/email/contact",     { method:"POST", body:JSON.stringify({ name, email, phone, type, message }) }),
  certificate: (name: string, email: string, courseName: string, certNumber: string) =>
    request<{ sent: boolean }>("/email/certificate", { method:"POST", body:JSON.stringify({ name, email, courseName, certNumber }) }),
  test:        () => request<{ sent: boolean; message: string }>("/email/test", { method:"POST" }),
};

// ── Admin (Admin role only) ───────────────────────
export const adminApi = {
  listUsers:  () => request<{ id: string; name: string; email: string; role: string; createdAt: string; college?: string }[]>("/admin/users"),
  updateRole: (userId: string, role: string) => request<{ id: string; name: string; role: string }>(`/admin/users/${userId}/role`, { method: "PUT", body: JSON.stringify({ role }) }),
  deleteUser: (userId: string) => request<{ deleted: boolean }>(`/admin/users/${userId}`, { method: "DELETE" }),
  stats:      () => request<{ totalUsers: number; totalStudents: number; totalFaculty: number; totalAdmins: number; totalEnrollments: number; totalCerts: number }>("/admin/stats"),
};

// ── Health ────────────────────────────────────────
export const healthCheck = () =>
  fetch(`${BASE}/health`).then(r => r.ok).catch(() => false);
