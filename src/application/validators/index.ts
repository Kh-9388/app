import { z } from 'zod';
import type { UserRole, UserStatus, InstituteStatus, SubscriptionPlan, CourseStatus, EnrollmentStatus, AttendanceStatus, AssignmentType, Gender, ParentRelationship, AcademicStatus } from '@/domain/types';

// ============================================================
// INSTITUTE VALIDATORS
// ============================================================

export const instituteSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(255),
  slug: z.string().min(2).max(100).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens only'),
  status: z.enum(['active', 'inactive', 'suspended'] as const).default('active'),
  subscription_plan: z.enum(['free', 'basic', 'pro'] as const).default('free'),
  address: z.string().nullable().optional(),
  phone: z.string().nullable().optional(),
  email: z.string().email().nullable().optional(),
  website: z.string().nullable().optional(),
  timezone: z.string().default('UTC'),
  language: z.string().default('en'),
});

export type InstituteInput = z.infer<typeof instituteSchema>;

// ============================================================
// USER VALIDATORS
// ============================================================

export const userSchema = z.object({
  email: z.string().email('Invalid email address'),
  full_name: z.string().min(2, 'Full name must be at least 2 characters').max(255),
  phone: z.string().nullable().optional(),
  role: z.enum(['super_admin', 'institute_manager', 'teacher', 'student', 'parent'] as const),
  status: z.enum(['active', 'inactive', 'pending', 'suspended'] as const).default('active'),
  institute_id: z.string().uuid().nullable().optional(),
});

export type UserInput = z.infer<typeof userSchema>;

// ============================================================
// TEACHER VALIDATORS
// ============================================================

export const teacherSchema = z.object({
  user_id: z.string().uuid(),
  institute_id: z.string().uuid(),
  specialization: z.string().nullable().optional(),
  bio: z.string().nullable().optional(),
  experience_years: z.number().int().min(0).default(0),
  hourly_rate: z.number().min(0).nullable().optional(),
  hire_date: z.string().nullable().optional(),
  employee_id: z.string().nullable().optional(),
});

export type TeacherInput = z.infer<typeof teacherSchema>;

// ============================================================
// STUDENT VALIDATORS
// ============================================================

export const studentSchema = z.object({
  user_id: z.string().uuid(),
  institute_id: z.string().uuid(),
  student_code: z.string().min(1, 'Student code is required').max(100),
  birth_date: z.string().nullable().optional(),
  gender: z.enum(['male', 'female', 'other'] as const).nullable().optional(),
  grade_level: z.string().nullable().optional(),
  emergency_contact_name: z.string().nullable().optional(),
  emergency_contact_phone: z.string().nullable().optional(),
  medical_notes: z.string().nullable().optional(),
  academic_status: z.enum(['active', 'graduated', 'suspended', 'withdrawn'] as const).default('active'),
});

export type StudentInput = z.infer<typeof studentSchema>;

// ============================================================
// PARENT VALIDATORS
// ============================================================

export const parentSchema = z.object({
  user_id: z.string().uuid(),
  institute_id: z.string().uuid(),
  occupation: z.string().nullable().optional(),
  relationship: z.enum(['father', 'mother', 'guardian', 'other'] as const).nullable().optional(),
  address: z.string().nullable().optional(),
  work_phone: z.string().nullable().optional(),
});

export type ParentInput = z.infer<typeof parentSchema>;

// ============================================================
// SUBJECT VALIDATORS
// ============================================================

export const subjectSchema = z.object({
  institute_id: z.string().uuid(),
  name: z.string().min(1, 'Name is required').max(255),
  code: z.string().max(50).nullable().optional(),
  description: z.string().nullable().optional(),
  credits: z.number().int().min(1).default(1),
  color: z.string().default('#2563EB'),
  icon: z.string().nullable().optional(),
  is_active: z.boolean().default(true),
});

export type SubjectInput = z.infer<typeof subjectSchema>;

// ============================================================
// COURSE VALIDATORS
// ============================================================

export const courseSchema = z.object({
  institute_id: z.string().uuid(),
  subject_id: z.string().uuid(),
  teacher_id: z.string().uuid().nullable().optional(),
  name: z.string().min(1, 'Name is required').max(255),
  code: z.string().max(50).nullable().optional(),
  description: z.string().nullable().optional(),
  capacity: z.number().int().min(1).default(30),
  price: z.number().min(0).default(0),
  currency: z.string().default('USD'),
  start_date: z.string(),
  end_date: z.string(),
  status: z.enum(['upcoming', 'active', 'completed', 'cancelled'] as const).default('upcoming'),
  syllabus: z.string().nullable().optional(),
  requirements: z.string().nullable().optional(),
});

export type CourseInput = z.infer<typeof courseSchema>;

// ============================================================
// ENROLLMENT VALIDATORS
// ============================================================

export const enrollmentSchema = z.object({
  student_id: z.string().uuid(),
  course_id: z.string().uuid(),
  status: z.enum(['pending', 'active', 'completed', 'dropped', 'cancelled'] as const).default('active'),
  notes: z.string().nullable().optional(),
});

export type EnrollmentInput = z.infer<typeof enrollmentSchema>;

// ============================================================
// SCHEDULE VALIDATORS
// ============================================================

export const scheduleSchema = z.object({
  course_id: z.string().uuid(),
  day_of_week: z.number().int().min(0).max(6),
  start_time: z.string(),
  end_time: z.string(),
  room_name: z.string().nullable().optional(),
  building: z.string().nullable().optional(),
  is_recurring: z.boolean().default(true),
  specific_date: z.string().nullable().optional(),
  notes: z.string().nullable().optional(),
});

export type ScheduleInput = z.infer<typeof scheduleSchema>;

// ============================================================
// ATTENDANCE VALIDATORS
// ============================================================

export const attendanceSchema = z.object({
  student_id: z.string().uuid(),
  course_id: z.string().uuid(),
  session_date: z.string(),
  status: z.enum(['present', 'absent', 'late', 'excused'] as const),
  check_in_time: z.string().nullable().optional(),
  check_out_time: z.string().nullable().optional(),
  notes: z.string().nullable().optional(),
});

export type AttendanceInput = z.infer<typeof attendanceSchema>;

// ============================================================
// ASSIGNMENT VALIDATORS
// ============================================================

export const assignmentSchema = z.object({
  course_id: z.string().uuid(),
  teacher_id: z.string().uuid().nullable().optional(),
  title: z.string().min(1, 'Title is required').max(255),
  description: z.string().nullable().optional(),
  instructions: z.string().nullable().optional(),
  type: z.enum(['homework', 'quiz', 'exam', 'project', 'lab', 'other'] as const).default('homework'),
  max_score: z.number().min(0).default(100),
  weight: z.number().min(0).default(1),
  due_date: z.string().nullable().optional(),
  allow_late_submission: z.boolean().default(false),
  late_penalty_percent: z.number().min(0).max(100).default(0),
});

export type AssignmentInput = z.infer<typeof assignmentSchema>;

// ============================================================
// GRADE VALIDATORS
// ============================================================

export const gradeSchema = z.object({
  student_id: z.string().uuid(),
  course_id: z.string().uuid(),
  assignment_id: z.string().uuid().nullable().optional(),
  grade: z.number().min(0, 'Grade must be >= 0'),
  max_grade: z.number().min(1, 'Max grade must be > 0').default(100),
  feedback: z.string().nullable().optional(),
  is_final: z.boolean().default(false),
});

export type GradeInput = z.infer<typeof gradeSchema>;

// ============================================================
// PAGINATION VALIDATOR
// ============================================================

export const paginationSchema = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  search: z.string().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc'] as const).default('desc'),
});

export type PaginationInput = z.infer<typeof paginationSchema>;
