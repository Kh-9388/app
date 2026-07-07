/**
 * EduNest Domain Types
 * Strict TypeScript - no 'any' usage
 */

// ============================================================
// ENUMS
// ============================================================

export type UserRole = 'super_admin' | 'institute_manager' | 'teacher' | 'student' | 'parent';

export type UserStatus = 'active' | 'inactive' | 'pending' | 'suspended';

export type InstituteStatus = 'active' | 'inactive' | 'suspended';

export type SubscriptionPlan = 'free' | 'basic' | 'pro';

export type CourseStatus = 'upcoming' | 'active' | 'completed' | 'cancelled';

export type EnrollmentStatus = 'pending' | 'active' | 'completed' | 'dropped' | 'cancelled';

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export type AssignmentType = 'homework' | 'quiz' | 'exam' | 'project' | 'lab' | 'other';

export type NotificationType = 'new_grade' | 'new_assignment' | 'attendance_alert' | 'new_message' | 'schedule_changed' | 'enrollment_update' | 'system';

export type NotificationPriority = 'low' | 'normal' | 'high' | 'urgent';

export type AuditAction = 'login' | 'logout' | 'create' | 'update' | 'delete' | 'view' | 'export' | 'import' | 'permission_change' | 'grade_change' | 'attendance_change' | 'impersonate';

export type AuditSeverity = 'debug' | 'info' | 'warning' | 'error' | 'critical';

export type Gender = 'male' | 'female' | 'other';

export type ParentRelationship = 'father' | 'mother' | 'guardian' | 'other';

export type AcademicStatus = 'active' | 'graduated' | 'suspended' | 'withdrawn';

// ============================================================
// BASE ENTITY
// ============================================================

export interface BaseEntity {
  id: string;
  created_at: string;
  updated_at: string;
}

// ============================================================
// INSTITUTE
// ============================================================

export interface Institute extends BaseEntity {
  name: string;
  slug: string;
  status: InstituteStatus;
  subscription_plan: SubscriptionPlan;
  subscription_expires_at: string | null;
  logo_url: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  timezone: string;
  language: string;
  max_teachers: number;
  max_students: number;
  max_courses: number;
  storage_used_mb: number;
  storage_limit_mb: number;
}

// ============================================================
// USER
// ============================================================

export interface User extends BaseEntity {
  institute_id: string | null;
  role: UserRole;
  email: string;
  full_name: string;
  phone: string | null;
  avatar_url: string | null;
  status: UserStatus;
  email_verified: boolean;
  phone_verified: boolean;
  last_login_at: string | null;
  last_login_ip: string | null;
  failed_login_attempts: number;
  locked_until: string | null;
  preferences: Record<string, unknown>;
}

// ============================================================
// TEACHER
// ============================================================

export interface Teacher extends BaseEntity {
  user_id: string;
  institute_id: string;
  specialization: string | null;
  bio: string | null;
  qualifications: Record<string, unknown>[];
  experience_years: number;
  hourly_rate: number | null;
  hire_date: string | null;
  employee_id: string | null;
  user?: User;
}

// ============================================================
// STUDENT
// ============================================================

export interface Student extends BaseEntity {
  user_id: string;
  institute_id: string;
  student_code: string;
  birth_date: string | null;
  gender: Gender | null;
  enrollment_date: string;
  grade_level: string | null;
  emergency_contact_name: string | null;
  emergency_contact_phone: string | null;
  medical_notes: string | null;
  academic_status: AcademicStatus;
  user?: User;
}

// ============================================================
// PARENT
// ============================================================

export interface Parent extends BaseEntity {
  user_id: string;
  institute_id: string;
  occupation: string | null;
  relationship: ParentRelationship | null;
  address: string | null;
  work_phone: string | null;
  user?: User;
}

// ============================================================
// PARENT_STUDENT
// ============================================================

export interface ParentStudent extends BaseEntity {
  parent_id: string;
  student_id: string;
  is_primary: boolean;
  can_pickup: boolean;
  can_view_grades: boolean;
  can_view_attendance: boolean;
  parent?: Parent;
  student?: Student;
}

// ============================================================
// SUBJECT
// ============================================================

export interface Subject extends BaseEntity {
  institute_id: string;
  name: string;
  code: string | null;
  description: string | null;
  credits: number;
  color: string;
  icon: string | null;
  is_active: boolean;
}

// ============================================================
// COURSE
// ============================================================

export interface Course extends BaseEntity {
  institute_id: string;
  subject_id: string;
  teacher_id: string | null;
  name: string;
  code: string | null;
  description: string | null;
  capacity: number;
  enrolled_count: number;
  price: number;
  currency: string;
  start_date: string;
  end_date: string;
  status: CourseStatus;
  syllabus: string | null;
  requirements: string | null;
  materials: Record<string, unknown>[];
  cover_image_url: string | null;
  subject?: Subject;
  teacher?: Teacher;
}

// ============================================================
// ENROLLMENT
// ============================================================

export interface Enrollment extends BaseEntity {
  student_id: string;
  course_id: string;
  status: EnrollmentStatus;
  enrollment_date: string;
  completion_date: string | null;
  final_grade: number | null;
  notes: string | null;
  student?: Student;
  course?: Course;
}

// ============================================================
// SCHEDULE
// ============================================================

export interface Schedule extends BaseEntity {
  course_id: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  room_name: string | null;
  building: string | null;
  is_recurring: boolean;
  specific_date: string | null;
  notes: string | null;
  course?: Course;
}

// ============================================================
// ATTENDANCE
// ============================================================

export interface Attendance extends BaseEntity {
  student_id: string;
  course_id: string;
  session_date: string;
  status: AttendanceStatus;
  check_in_time: string | null;
  check_out_time: string | null;
  recorded_by: string | null;
  notes: string | null;
  latitude: number | null;
  longitude: number | null;
  student?: Student;
  course?: Course;
}

// ============================================================
// ASSIGNMENT
// ============================================================

export interface Assignment extends BaseEntity {
  course_id: string;
  teacher_id: string | null;
  title: string;
  description: string | null;
  instructions: string | null;
  type: AssignmentType;
  max_score: number;
  weight: number;
  due_date: string | null;
  allow_late_submission: boolean;
  late_penalty_percent: number;
  attachments: Record<string, unknown>[];
  is_published: boolean;
  published_at: string | null;
  course?: Course;
  teacher?: Teacher;
}

// ============================================================
// GRADE
// ============================================================

export interface Grade extends BaseEntity {
  student_id: string;
  course_id: string;
  assignment_id: string | null;
  grade: number;
  max_grade: number;
  percentage: number;
  letter_grade: string;
  feedback: string | null;
  graded_by: string | null;
  graded_at: string | null;
  is_final: boolean;
  student?: Student;
  course?: Course;
  assignment?: Assignment;
}

// ============================================================
// NOTIFICATION
// ============================================================

export interface Notification {
  id: string;
  institute_id: string;
  receiver_id: string;
  sender_id: string | null;
  type: NotificationType;
  title: string;
  message: string;
  data: Record<string, unknown>;
  is_read: boolean;
  read_at: string | null;
  priority: NotificationPriority;
  action_url: string | null;
  push_sent: boolean;
  push_delivered: boolean;
  created_at: string;
}

// ============================================================
// AUDIT LOG
// ============================================================

export interface AuditLog {
  id: string;
  institute_id: string | null;
  user_id: string | null;
  actor_email: string | null;
  actor_role: UserRole | null;
  action: AuditAction;
  entity: string;
  entity_id: string | null;
  old_value: Record<string, unknown> | null;
  new_value: Record<string, unknown> | null;
  changes_summary: string | null;
  ip_address: string | null;
  user_agent: string | null;
  request_id: string | null;
  session_id: string | null;
  severity: AuditSeverity;
  created_at: string;
}

// ============================================================
// SETTINGS
// ============================================================

export interface Setting extends BaseEntity {
  institute_id: string;
  key: string;
  value: Record<string, unknown>;
  category: string;
}

// ============================================================
// DASHBOARD DATA
// ============================================================

export interface AdminDashboardData {
  totalInstitutes: number;
  activeInstitutes: number;
  totalUsers: number;
  totalTeachers: number;
  totalStudents: number;
  totalParents: number;
  recentAuditLogs: AuditLog[];
  institutesByPlan: { plan: SubscriptionPlan; count: number }[];
}

export interface ManagerDashboardData {
  totalTeachers: number;
  totalStudents: number;
  totalCourses: number;
  activeEnrollments: number;
  recentAttendance: Attendance[];
  courseStats: { courseName: string; enrolled: number; capacity: number }[];
  attendanceToday: { present: number; absent: number; late: number; excused: number };
}

export interface TeacherDashboardData {
  myCourses: Course[];
  upcomingClasses: Schedule[];
  pendingGrades: number;
  attendanceSummary: { courseName: string; rate: number }[];
  totalStudents: number;
}

export interface StudentDashboardData {
  enrolledCourses: Course[];
  todaySchedule: Schedule[];
  recentGrades: Grade[];
  pendingAssignments: Assignment[];
  attendanceRate: number;
}

export interface ParentDashboardData {
  children: Student[];
  childrenAttendance: { studentName: string; status: AttendanceStatus; date: string }[];
  childrenGrades: { studentName: string; courseName: string; grade: number; maxGrade: number }[];
  notifications: Notification[];
}

// ============================================================
// PAGINATION
// ============================================================

export interface PaginationParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResult<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// ============================================================
// API RESPONSE
// ============================================================

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  status: number;
}

export interface AuthResponse {
  user: User | null;
  institute: Institute | null;
  session: unknown | null;
}
