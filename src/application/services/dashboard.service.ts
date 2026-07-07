
import { createClient } from '@/infrastructure/supabase/server';
import type {
  AdminDashboardData,
  ManagerDashboardData,
  TeacherDashboardData,
  StudentDashboardData,
  ParentDashboardData,
  User,
  Teacher,
  Student,
  Parent,
  Course,
  Schedule,
  Grade,
  Assignment,
  Attendance,
  Notification,
  AuditLog,
} from '@/domain/types';

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  const supabase = await createClient();

  const { count: totalInstitutes } = await supabase.from('institutes').select('*', { count: 'exact', head: true });
  const { count: activeInstitutes } = await supabase.from('institutes').select('*', { count: 'exact', head: true }).eq('status', 'active');
  const { count: totalUsers } = await supabase.from('users').select('*', { count: 'exact', head: true });
  const { count: totalTeachers } = await supabase.from('teachers').select('*', { count: 'exact', head: true });
  const { count: totalStudents } = await supabase.from('students').select('*', { count: 'exact', head: true });
  const { count: totalParents } = await supabase.from('parents').select('*', { count: 'exact', head: true });

  const { data: recentAuditLogs } = await supabase
    .from('audit_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(10);

  const { data: institutes } = await supabase.from('institutes').select('subscription_plan');
  const institutesByPlan = [
    { plan: 'free' as const, count: institutes?.filter(i => i.subscription_plan === 'free').length || 0 },
    { plan: 'basic' as const, count: institutes?.filter(i => i.subscription_plan === 'basic').length || 0 },
    { plan: 'pro' as const, count: institutes?.filter(i => i.subscription_plan === 'pro').length || 0 },
  ];

  return {
    totalInstitutes: totalInstitutes || 0,
    activeInstitutes: activeInstitutes || 0,
    totalUsers: totalUsers || 0,
    totalTeachers: totalTeachers || 0,
    totalStudents: totalStudents || 0,
    totalParents: totalParents || 0,
    recentAuditLogs: (recentAuditLogs || []) as AuditLog[],
    institutesByPlan,
  };
}

export async function getManagerDashboardData(instituteId: string): Promise<ManagerDashboardData> {
  const supabase = await createClient();

  const { count: totalTeachers } = await supabase.from('teachers').select('*', { count: 'exact', head: true }).eq('institute_id', instituteId);
  const { count: totalStudents } = await supabase.from('students').select('*', { count: 'exact', head: true }).eq('institute_id', instituteId);
  const { count: totalCourses } = await supabase.from('courses').select('*', { count: 'exact', head: true }).eq('institute_id', instituteId);
  const { count: activeEnrollments } = await supabase.from('enrollments').select('*', { count: 'exact', head: true }).eq('status', 'active');

  // Get courses with enrollment counts
  const { data: courses } = await supabase
    .from('courses')
    .select('*')
    .eq('institute_id', instituteId)
    .limit(5);

  const courseStats = (courses || []).map(c => ({
    courseName: c.name,
    enrolled: c.enrolled_count,
    capacity: c.capacity,
  }));

  // Today's attendance
  const today = new Date().toISOString().split('T')[0];
  const { data: todayAttendance } = await supabase
    .from('attendance')
    .select('*')
    .eq('session_date', today);

  const attendanceCounts = {
    present: todayAttendance?.filter(a => a.status === 'present').length || 0,
    absent: todayAttendance?.filter(a => a.status === 'absent').length || 0,
    late: todayAttendance?.filter(a => a.status === 'late').length || 0,
    excused: todayAttendance?.filter(a => a.status === 'excused').length || 0,
  };

  return {
    totalTeachers: totalTeachers || 0,
    totalStudents: totalStudents || 0,
    totalCourses: totalCourses || 0,
    activeEnrollments: activeEnrollments || 0,
    recentAttendance: (todayAttendance || []) as Attendance[],
    courseStats,
    attendanceToday: attendanceCounts,
  };
}

export async function getTeacherDashboardData(userId: string): Promise<TeacherDashboardData> {
  const supabase = await createClient();

  // Get teacher record
  const { data: teacherData } = await supabase
    .from('teachers')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (!teacherData) {
    return { myCourses: [], upcomingClasses: [], pendingGrades: 0, attendanceSummary: [], totalStudents: 0 };
  }

  const teacher = teacherData as Teacher;

  // Get teacher's courses
  const { data: courses } = await supabase
    .from('courses')
    .select('*, subject:subjects(*)')
    .eq('teacher_id', teacher.id);

  const myCourses = (courses || []) as Course[];

  // Get upcoming schedules
  const today = new Date().toISOString().split('T')[0];
  const { data: schedules } = await supabase
    .from('schedules')
    .select('*, course:courses(*)')
    .in('course_id', myCourses.map(c => c.id))
    .order('start_time', { ascending: true })
    .limit(5);

  // Count pending grades (ungraded assignments)
  const { count: pendingGrades } = await supabase
    .from('assignments')
    .select('*', { count: 'exact', head: true })
    .in('course_id', myCourses.map(c => c.id))
    .eq('is_published', true);

  // Get total students across all courses
  const { count: totalStudents } = await supabase
    .from('enrollments')
    .select('*', { count: 'exact', head: true })
    .in('course_id', myCourses.map(c => c.id))
    .eq('status', 'active');

  return {
    myCourses,
    upcomingClasses: (schedules || []) as Schedule[],
    pendingGrades: pendingGrades || 0,
    attendanceSummary: [],
    totalStudents: totalStudents || 0,
  };
}

export async function getStudentDashboardData(userId: string): Promise<StudentDashboardData> {
  const supabase = await createClient();

  // Get student record
  const { data: studentData } = await supabase
    .from('students')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (!studentData) {
    return { enrolledCourses: [], todaySchedule: [], recentGrades: [], pendingAssignments: [], attendanceRate: 0 };
  }

  const student = studentData as Student;

  // Get enrolled courses
  const { data: enrollments } = await supabase
    .from('enrollments')
    .select('*, course:courses(*)')
    .eq('student_id', student.id)
    .eq('status', 'active');

  const enrolledCourses = (enrollments || []).map(e => (e.course || {})) as Course[];

  // Get today's schedule
  const today = new Date().toISOString().split('T')[0];
  const { data: schedules } = await supabase
    .from('schedules')
    .select('*, course:courses(*)')
    .in('course_id', enrolledCourses.map(c => c.id));

  // Get recent grades
  const { data: grades } = await supabase
    .from('grades')
    .select('*, course:courses(*), assignment:assignments(*)')
    .eq('student_id', student.id)
    .order('created_at', { ascending: false })
    .limit(5);

  // Get pending assignments
  const { data: assignments } = await supabase
    .from('assignments')
    .select('*, course:courses(*)')
    .in('course_id', enrolledCourses.map(c => c.id))
    .eq('is_published', true)
    .order('due_date', { ascending: true })
    .limit(5);

  // Calculate attendance rate
  const { data: attendance } = await supabase
    .from('attendance')
    .select('*')
    .eq('student_id', student.id);

  const totalRecords = attendance?.length || 0;
  const presentRecords = attendance?.filter(a => a.status === 'present' || a.status === 'late').length || 0;
  const attendanceRate = totalRecords > 0 ? Math.round((presentRecords / totalRecords) * 100) : 0;

  return {
    enrolledCourses,
    todaySchedule: (schedules || []) as Schedule[],
    recentGrades: (grades || []) as Grade[],
    pendingAssignments: (assignments || []) as Assignment[],
    attendanceRate,
  };
}

export async function getParentDashboardData(userId: string): Promise<ParentDashboardData> {
  const supabase = await createClient();

  // Get parent record
  const { data: parentData } = await supabase
    .from('parents')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (!parentData) {
    return { children: [], childrenAttendance: [], childrenGrades: [], notifications: [] };
  }

  const parent = parentData as Parent;

  // Get children
  const { data: links } = await supabase
    .from('parent_student')
    .select('*, student:students(*, user:users(*))')
    .eq('parent_id', parent.id);

  const children = (links || []).map(l => l.student).filter(Boolean) as Student[];

  // Get children's attendance
  const { data: attendance } = await supabase
    .from('attendance')
    .select('*, student:students(*), course:courses(*)')
    .in('student_id', children.map(c => c.id))
    .order('session_date', { ascending: false })
    .limit(10);

  const childrenAttendance = (attendance || []).map(a => ({
    studentName: (a.student as Student)?.user?.full_name || '',
    status: a.status,
    date: a.session_date,
  }));

  // Get children's grades
  const { data: grades } = await supabase
    .from('grades')
    .select('*, student:students(*), course:courses(*)')
    .in('student_id', children.map(c => c.id))
    .order('created_at', { ascending: false })
    .limit(10);

  const childrenGrades = (grades || []).map(g => ({
    studentName: (g.student as Student)?.user?.full_name || '',
    courseName: (g.course as Course)?.name || '',
    grade: g.grade,
    maxGrade: g.max_grade,
  }));

  // Get notifications
  const { data: notifications } = await supabase
    .from('notifications')
    .select('*')
    .eq('receiver_id', userId)
    .order('created_at', { ascending: false })
    .limit(10);

  return {
    children,
    childrenAttendance,
    childrenGrades,
    notifications: (notifications || []) as Notification[],
  };
}
