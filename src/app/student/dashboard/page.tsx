'use client';

import { AuthGuard } from '@/presentation/components/layout/AuthGuard';
import { StatCard } from '@/presentation/components/ui/StatCard';
import { useStudentDashboard } from '@/application/hooks/useDashboard';
import { useAuth } from '@/application/hooks/useAuth';
import { BookOpen, Award, ClipboardCheck, FileText } from 'lucide-react';

export default function StudentDashboardPage() {
  const { user } = useAuth();
  const { data, loading } = useStudentDashboard(user?.id || '');

  return (
    <AuthGuard allowedRoles={['student']}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
          <p className="text-gray-500">Welcome back, {user?.full_name}</p>
        </div>

        {loading || !data ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard title="Enrolled Courses" value={data.enrolledCourses.length} icon={<BookOpen className="w-6 h-6" />} color="blue" />
              <StatCard title="Recent Grades" value={data.recentGrades.length} icon={<Award className="w-6 h-6" />} color="green" />
              <StatCard title="Pending Assignments" value={data.pendingAssignments.length} icon={<FileText className="w-6 h-6" />} color="amber" />
              <StatCard title="Attendance Rate" value={`${data.attendanceRate}%`} icon={<ClipboardCheck className="w-6 h-6" />} color="purple" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">Recent Grades</h3>
                {data.recentGrades.length === 0 ? (
                  <p className="text-gray-500 text-sm">No grades yet</p>
                ) : (
                  <div className="space-y-3">
                    {data.recentGrades.map((grade) => (
                      <div key={grade.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-sm">
                            {((grade.assignment as unknown as Record<string, unknown>)?.title as string) || 'Direct Grade'}
                          </p>
                          <p className="text-xs text-gray-500">
                            {((grade.course as unknown as Record<string, unknown>)?.name as string) || 'Course'}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className={`text-lg font-bold ${grade.percentage >= 80 ? 'text-green-600' : grade.percentage >= 60 ? 'text-amber-600' : 'text-red-600'}`}>
                            {grade.grade}/{grade.max_grade}
                          </span>
                          <p className="text-xs text-gray-500">{grade.percentage}% ({grade.letter_grade})</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-xl border shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">Pending Assignments</h3>
                {data.pendingAssignments.length === 0 ? (
                  <p className="text-gray-500 text-sm">No pending assignments</p>
                ) : (
                  <div className="space-y-3">
                    {data.pendingAssignments.map((assignment) => (
                      <div key={assignment.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start">
                          <p className="font-medium text-sm">{assignment.title}</p>
                          <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded-full">{assignment.type}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {((assignment.course as unknown as Record<string, unknown>)?.name as string) || 'Course'}
                        </p>
                        {assignment.due_date && <p className="text-xs text-red-500 mt-1">Due: {new Date(assignment.due_date).toLocaleDateString()}</p>}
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
