'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/infrastructure/supabase/client';
import type {
  AdminDashboardData,
  ManagerDashboardData,
  TeacherDashboardData,
  StudentDashboardData,
  ParentDashboardData,
  AuditLog,
  Attendance,
} from '@/domain/types';

export function useAdminDashboard() {
  const [data, setData] = useState<AdminDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetchData = useCallback(async () => {
    setLoading(true);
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

    setData({
      totalInstitutes: totalInstitutes || 0,
      activeInstitutes: activeInstitutes || 0,
      totalUsers: totalUsers || 0,
      totalTeachers: totalTeachers || 0,
      totalStudents: totalStudents || 0,
      totalParents: totalParents || 0,
      recentAuditLogs: (recentAuditLogs || []) as AuditLog[],
      institutesByPlan,
    });
    setLoading(false);
  }, [supabase]);

  useEffect(() => { fetchData(); }, [fetchData]);

  return { data, loading, refresh: fetchData };
}

export function useManagerDashboard(instituteId: string) {
  const [data, setData] = useState<ManagerDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetchData = useCallback(async () => {
    if (!instituteId) return;
    setLoading(true);

    const { count: totalTeachers } = await supabase.from('teachers').select('*', { count: 'exact', head: true }).eq('institute_id', instituteId);
    const { count: totalStudents } = await supabase.from('students').select('*', { count: 'exact', head: true }).eq('institute_id', instituteId);
    const { count: totalCourses } = await supabase.from('courses').select('*', { count: 'exact', head: true }).eq('institute_id', instituteId);
    const { count: activeEnrollments } = await supabase.from('enrollments').select('*', { count: 'exact', head: true }).eq('status', 'active');

    const { data: courses } = await supabase.from('courses').select('*').eq('institute_id', instituteId).limit(5);
    const courseStats = (courses || []).map(c => ({ courseName: c.name, enrolled: c.enrolled_count, capacity: c.capacity }));

    const today = new Date().toISOString().split('T')[0];
    const { data: todayAttendance } = await supabase.from('attendance').select('*').eq('session_date', today);
    const attendanceCounts = {
      present: todayAttendance?.filter(a => a.status === 'present').length || 0,
      absent: todayAttendance?.filter(a => a.status === 'absent').length || 0,
      late: todayAttendance?.filter(a => a.status === 'late').length || 0,
      excused: todayAttendance?.filter(a => a.status === 'excused').length || 0,
    };

    setData({
      totalTeachers: totalTeachers || 0,
      totalStudents: totalStudents || 0,
      totalCourses: totalCourses || 0,
      activeEnrollments: activeEnrollments || 0,
      recentAttendance: (todayAttendance || []) as Attendance[],
      courseStats,
      attendanceToday: attendanceCounts,
    });
    setLoading(false);
  }, [supabase, instituteId]);

  useEffect(() => { fetchData(); }, [fetchData]);

  return { data, loading, refresh: fetchData };
}

export function useTeacherDashboard(userId: string) {
  const [data, setData] = useState<TeacherDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetchData = useCallback(async () => {
    if (!userId) return;
    setLoading(true);

    const { data: teacherData } = await supabase.from('teachers').select('*').eq('user_id', userId).single();
    if (!teacherData) {
      setData({ myCourses: [], upcomingClasses: [], pendingGrades: 0, attendanceSummary: [], totalStudents: 0 });
      setLoading(false);
      return;
    }

    const { data: courses } = await supabase.from('courses').select('*').eq('teacher_id', teacherData.id);
    const myCourses = (courses || []) as TeacherDashboardData['myCourses'];

    const { data: schedules } = await supabase.from('schedules').select('*').in('course_id', myCourses.map(c => c.id)).order('start_time', { ascending: true }).limit(5);

    const { count: pendingGrades } = await supabase.from('assignments').select('*', { count: 'exact', head: true }).in('course_id', myCourses.map(c => c.id)).eq('is_published', true);

    const { count: totalStudents } = await supabase.from('enrollments').select('*', { count: 'exact', head: true }).in('course_id', myCourses.map(c => c.id)).eq('status', 'active');

    setData({
      myCourses,
      upcomingClasses: (schedules || []) as TeacherDashboardData['upcomingClasses'],
      pendingGrades: pendingGrades || 0,
      attendanceSummary: [],
      totalStudents: totalStudents || 0,
    });
    setLoading(false);
  }, [supabase, userId]);

  useEffect(() => { fetchData(); }, [fetchData]);

  return { data, loading, refresh: fetchData };
}

export function useStudentDashboard(userId: string) {
  const [data, setData] = useState<StudentDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetchData = useCallback(async () => {
    if (!userId) return;
    setLoading(true);

    const { data: studentData } = await supabase.from('students').select('*').eq('user_id', userId).single();
    if (!studentData) {
      setData({ enrolledCourses: [], todaySchedule: [], recentGrades: [], pendingAssignments: [], attendanceRate: 0 });
      setLoading(false);
      return;
    }

    const { data: enrollments } = await supabase.from('enrollments').select('*, course:courses(*)').eq('student_id', studentData.id).eq('status', 'active');
    const enrolledCourses = (enrollments || []).map(e => (e.course || {}) as StudentDashboardData['enrolledCourses'][0]);

    const { data: grades } = await supabase.from('grades').select('*, course:courses(*), assignment:assignments(*)').eq('student_id', studentData.id).order('created_at', { ascending: false }).limit(5);

    const { data: assignments } = await supabase.from('assignments').select('*, course:courses(*)').in('course_id', enrolledCourses.map(c => c.id)).eq('is_published', true).order('due_date', { ascending: true }).limit(5);

    const { data: attendance } = await supabase.from('attendance').select('*').eq('student_id', studentData.id);
    const totalRecords = attendance?.length || 0;
    const presentRecords = attendance?.filter(a => a.status === 'present' || a.status === 'late').length || 0;
    const attendanceRate = totalRecords > 0 ? Math.round((presentRecords / totalRecords) * 100) : 0;

    setData({
      enrolledCourses,
      todaySchedule: [],
      recentGrades: (grades || []) as StudentDashboardData['recentGrades'],
      pendingAssignments: (assignments || []) as StudentDashboardData['pendingAssignments'],
      attendanceRate,
    });
    setLoading(false);
  }, [supabase, userId]);

  useEffect(() => { fetchData(); }, [fetchData]);

  return { data, loading, refresh: fetchData };
}

export function useParentDashboard(userId: string) {
  const [data, setData] = useState<ParentDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetchData = useCallback(async () => {
    if (!userId) return;
    setLoading(true);

    const { data: parentData } = await supabase.from('parents').select('*').eq('user_id', userId).single();
    if (!parentData) {
      setData({ children: [], childrenAttendance: [], childrenGrades: [], notifications: [] });
      setLoading(false);
      return;
    }

    const { data: links } = await supabase.from('parent_student').select('*, student:students(*)').eq('parent_id', parentData.id);
    const children = (links || []).map(l => l.student).filter(Boolean) as ParentDashboardData['children'];

    const { data: attendance } = await supabase.from('attendance').select('*, student:students(*), course:courses(*)').in('student_id', children.map(c => c.id)).order('session_date', { ascending: false }).limit(10);

    const childrenAttendance = (attendance || []).map(a => ({
      studentName: ((a.student as unknown as Record<string, unknown>)?.user as Record<string, unknown>)?.full_name as string || '',
      status: a.status as 'present' | 'absent' | 'late' | 'excused',
      date: a.session_date,
    }));

    const { data: grades } = await supabase.from('grades').select('*, student:students(*), course:courses(*)').in('student_id', children.map(c => c.id)).order('created_at', { ascending: false }).limit(10);

    const childrenGrades = (grades || []).map(g => ({
      studentName: ((g.student as unknown as Record<string, unknown>)?.user as Record<string, unknown>)?.full_name as string || '',
      courseName: ((g.course as unknown as Record<string, unknown>)?.name as string) || '',
      grade: g.grade,
      maxGrade: g.max_grade,
    }));

    const { data: notifications } = await supabase.from('notifications').select('*').eq('receiver_id', userId).order('created_at', { ascending: false }).limit(10);

    setData({ children, childrenAttendance, childrenGrades, notifications: (notifications || []) as ParentDashboardData['notifications'] });
    setLoading(false);
  }, [supabase, userId]);

  useEffect(() => { fetchData(); }, [fetchData]);

  return { data, loading, refresh: fetchData };
}
