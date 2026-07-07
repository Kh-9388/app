'use client';

import { AuthGuard } from '@/presentation/components/layout/AuthGuard';
import { StatCard } from '@/presentation/components/ui/StatCard';
import { useParentDashboard } from '@/application/hooks/useDashboard';
import { useAuth } from '@/application/hooks/useAuth';
import { Users, Award, ClipboardCheck, Bell } from 'lucide-react';

export default function ParentDashboardPage() {
  const { user } = useAuth();
  const { data, loading } = useParentDashboard(user?.id || '');

  return (
    <AuthGuard allowedRoles={['parent']}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Parent Dashboard</h1>
          <p className="text-gray-500">Welcome back, {user?.full_name}</p>
        </div>

        {loading || !data ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard title="Children" value={data.children.length} icon={<Users className="w-6 h-6" />} color="blue" />
              <StatCard title="Recent Grades" value={data.childrenGrades.length} icon={<Award className="w-6 h-6" />} color="green" />
              <StatCard title="Attendance Records" value={data.childrenAttendance.length} icon={<ClipboardCheck className="w-6 h-6" />} color="amber" />
              <StatCard title="Notifications" value={data.notifications.length} icon={<Bell className="w-6 h-6" />} color="purple" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">My Children</h3>
                {data.children.length === 0 ? (
                  <p className="text-gray-500 text-sm">No children linked</p>
                ) : (
                  <div className="space-y-3">
                    {data.children.map((child) => (
                      <div key={child.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{((child as unknown as Record<string, unknown>).user as Record<string, unknown>)?.full_name as string || 'Student'}</p>
                          <p className="text-xs text-gray-500">{child.student_code} | {child.grade_level} | {child.academic_status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-xl border shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">Children's Recent Grades</h3>
                {data.childrenGrades.length === 0 ? (
                  <p className="text-gray-500 text-sm">No grades yet</p>
                ) : (
                  <div className="space-y-3">
                    {data.childrenGrades.slice(0, 5).map((grade, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{grade.studentName}</p>
                          <p className="text-xs text-gray-500">{grade.courseName}</p>
                        </div>
                        <span className={`text-sm font-bold ${(grade.grade / grade.maxGrade) * 100 >= 80 ? 'text-green-600' : (grade.grade / grade.maxGrade) * 100 >= 60 ? 'text-amber-600' : 'text-red-600'}`}>
                          {grade.grade}/{grade.maxGrade}
                        </span>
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
