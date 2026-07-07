'use client';

import { AuthGuard } from '@/presentation/components/layout/AuthGuard';
import { StatCard } from '@/presentation/components/ui/StatCard';
import { useTeacherDashboard } from '@/application/hooks/useDashboard';
import { useAuth } from '@/application/hooks/useAuth';
import { BookOpen, Users, Award, Clock } from 'lucide-react';

export default function TeacherDashboardPage() {
  const { user } = useAuth();
  const { data, loading } = useTeacherDashboard(user?.id || '');

  return (
    <AuthGuard allowedRoles={['teacher']}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Teacher Dashboard</h1>
          <p className="text-gray-500">Welcome back, {user?.full_name}</p>
        </div>

        {loading || !data ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard title="My Courses" value={data.myCourses.length} icon={<BookOpen className="w-6 h-6" />} color="blue" />
              <StatCard title="Total Students" value={data.totalStudents} icon={<Users className="w-6 h-6" />} color="green" />
              <StatCard title="Pending Grades" value={data.pendingGrades} icon={<Award className="w-6 h-6" />} color="amber" />
              <StatCard title="Upcoming Classes" value={data.upcomingClasses.length} icon={<Clock className="w-6 h-6" />} color="purple" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">My Courses</h3>
                {data.myCourses.length === 0 ? (
                  <p className="text-gray-500 text-sm">No courses assigned</p>
                ) : (
                  <div className="space-y-3">
                    {data.myCourses.map((course) => (
                      <div key={course.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{course.name}</p>
                          <p className="text-xs text-gray-500">{course.code} | {course.enrolled_count}/{course.capacity} students</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          course.status === 'active' ? 'bg-green-100 text-green-700' :
                          course.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>{course.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-xl border shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">Upcoming Schedule</h3>
                {data.upcomingClasses.length === 0 ? (
                  <p className="text-gray-500 text-sm">No upcoming classes</p>
                ) : (
                  <div className="space-y-3">
                    {data.upcomingClasses.map((schedule, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Clock className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{((schedule as unknown as Record<string, unknown>).course as Record<string, unknown>)?.name as string || 'Course'}</p>
                          <p className="text-xs text-gray-500">
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][schedule.day_of_week]} | {schedule.start_time} - {schedule.end_time}
                          </p>
                          {schedule.room_name && <p className="text-xs text-gray-400">Room: {schedule.room_name}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </AuthGuard>
  );
}
