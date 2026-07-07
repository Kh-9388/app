'use client';

import { AuthGuard } from '@/presentation/components/layout/AuthGuard';
import { StatCard } from '@/presentation/components/ui/StatCard';
import { useAdminDashboard } from '@/application/hooks/useDashboard';
import { Building2, Users, GraduationCap, UserCheck, Shield } from 'lucide-react';

export default function AdminDashboardPage() {
  const { data, loading } = useAdminDashboard();

  return (
    <AuthGuard allowedRoles={['super_admin']}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500">Platform-wide overview and analytics</p>
        </div>

        {loading || !data ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard title="Total Institutes" value={data.totalInstitutes} icon={<Building2 className="w-6 h-6" />} color="blue" />
              <StatCard title="Total Users" value={data.totalUsers} icon={<Users className="w-6 h-6" />} color="green" />
              <StatCard title="Total Teachers" value={data.totalTeachers} icon={<GraduationCap className="w-6 h-6" />} color="purple" />
              <StatCard title="Total Students" value={data.totalStudents} icon={<UserCheck className="w-6 h-6" />} color="amber" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">Subscription Plans</h3>
                <div className="space-y-3">
                  {data.institutesByPlan.map((plan) => (
                    <div key={plan.plan} className="flex items-center justify-between">
                      <span className="capitalize text-sm font-medium">{plan.plan} Plan</span>
                      <div className="flex items-center gap-3">
                        <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${plan.plan === 'pro' ? 'bg-blue-500' : plan.plan === 'basic' ? 'bg-green-500' : 'bg-gray-400'}`}
                            style={{ width: `${data.totalInstitutes > 0 ? (plan.count / data.totalInstitutes) * 100 : 0}%` }} />
                        </div>
                        <span className="text-sm text-gray-600 w-8">{plan.count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-sm text-gray-500">Active Institutes</span>
                    <span className="text-sm font-semibold">{data.activeInstitutes}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-sm text-gray-500">Total Parents</span>
                    <span className="text-sm font-semibold">{data.totalParents}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-sm text-gray-500">Suspended Institutes</span>
                    <span className="text-sm font-semibold">{data.totalInstitutes - data.activeInstitutes}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-semibold">Recent Audit Logs</h3>
              </div>
              {data.recentAuditLogs.length === 0 ? (
                <p className="text-gray-500 text-sm">No audit logs found</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2 px-3 font-medium text-gray-500">Action</th>
                        <th className="text-left py-2 px-3 font-medium text-gray-500">Entity</th>
                        <th className="text-left py-2 px-3 font-medium text-gray-500">Actor</th>
                        <th className="text-left py-2 px-3 font-medium text-gray-500">Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.recentAuditLogs.map((log) => (
                        <tr key={log.id} className="border-b hover:bg-gray-50">
                          <td className="py-2 px-3">
                            <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                              log.action === 'create' ? 'bg-green-100 text-green-700' :
                              log.action === 'update' ? 'bg-blue-100 text-blue-700' :
                              log.action === 'delete' ? 'bg-red-100 text-red-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>{log.action}</span>
                          </td>
                          <td className="py-2 px-3">{log.entity}</td>
                          <td className="py-2 px-3">{log.actor_email || 'System'}</td>
                          <td className="py-2 px-3 text-gray-500">{new Date(log.created_at).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </AuthGuard>
  );
}
