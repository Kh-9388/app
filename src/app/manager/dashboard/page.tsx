'use client';

import { AuthGuard } from '@/presentation/components/layout/AuthGuard';
import { StatCard } from '@/presentation/components/ui/StatCard';
import { useManagerDashboard } from '@/application/hooks/useDashboard';
import { useAuth } from '@/application/hooks/useAuth';
import { GraduationCap, Users, BookOpen, UserCheck } from 'lucide-react';

export default function ManagerDashboardPage() {
  const { user } = useAuth();
  const { data, loading } = useManagerDashboard(user?.institute_id || '');

  return (
    <AuthGuard allowedRoles={['institute_manager']}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Institute Dashboard</h1>
          <p className="text-gray-500">Institute management overview</p>
        </div>

        {loading || !data ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard title="Teachers" value={data.totalTeachers} icon={<GraduationCap className="w-6 h-6" />} color="blue" />
              <StatCard title="Students" value={data.totalStudents} icon={<Users className="w-6 h-6" />} color="green" />
              <StatCard title="Courses" value={data.totalCourses} icon={<BookOpen className="w-6 h-6" />} color="purple" />
              <StatCard title="Active Enrollments" value={data.activeEnrollments} icon={<UserCheck className="w-6 h-6" />} color="amber" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">Course Enrollment Status</h3>
                {data.courseStats.length === 0 ? (
                  <p className="text-gray-500 text-sm">No courses found</p>
                ) : (
                  <div className="space-y-3">
                    {data.courseStats.map((course, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium">{course.courseName}</span>
                          <span className="text-gray-500">{course.enrolled}/{course.capacity}</span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full transition-all" style={{ width: `${course.capacity > 0 ? (course.enrolled / course.capacity) * 100 : 0}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-xl border shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">Today's Attendance</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-2xl font-bold text-green-700">{data.attendanceToday.present}</p>
                    <p className="text-sm text-green-600">Present</p>
                  </div>
                  <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                    <p className="text-2xl font-bold text-red-700">{data.attendanceToday.absent}</p>
                    <p className="text-sm text-red-600">Absent</p>
                  </div>
                  <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                    <p className="text-2xl font-bold text-amber-700">{data.attendanceToday.late}</p>
                    <p className="text-sm text-amber-600">Late</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-2xl font-bold text-blue-700">{data.attendanceToday.excused}</p>
                    <p className="text-sm text-blue-600">Excused</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </AuthGuard>
  );
}
