'use client';

import { AuthGuard } from '@/presentation/components/layout/AuthGuard';
import { useAuth } from '@/application/hooks/useAuth';
import { Settings, Bell, Shield, Palette } from 'lucide-react';

export default function SettingsPage() {
  const { user, institute } = useAuth();

  return (
    <AuthGuard allowedRoles={['super_admin', 'institute_manager']}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-500">Manage your institute settings</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl border shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Settings className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-semibold">General Settings</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Institute Name</label>
                <input type="text" defaultValue={institute?.name || ''} className="w-full px-3 py-2 border rounded-lg text-sm" readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" defaultValue={institute?.email || ''} className="w-full px-3 py-2 border rounded-lg text-sm" readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input type="text" defaultValue={institute?.phone || ''} className="w-full px-3 py-2 border rounded-lg text-sm" readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Timezone</label>
                <input type="text" defaultValue={institute?.timezone || 'UTC'} className="w-full px-3 py-2 border rounded-lg text-sm" readOnly />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-amber-100 rounded-lg">
                <Bell className="w-5 h-5 text-amber-600" />
              </div>
              <h3 className="font-semibold">Notifications</h3>
            </div>
            <div className="space-y-3">
              {['New Grade', 'New Assignment', 'Attendance Alert', 'Schedule Change'].map((setting) => (
                <div key={setting} className="flex items-center justify-between py-2">
                  <span className="text-sm">{setting}</span>
                  <button className="relative inline-flex h-5 w-9 items-center rounded-full bg-blue-600">
                    <span className="inline-block h-3 w-3 transform translate-x-5 rounded-full bg-white transition" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Palette className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="font-semibold">Appearance</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Primary Color</label>
                <div className="flex gap-2">
                  {['#2563EB', '#22C55E', '#EF4444', '#F59E0B', '#8B5CF6'].map((color) => (
                    <div key={color} className="w-8 h-8 rounded-full border-2 border-white shadow cursor-pointer" style={{ backgroundColor: color }} />
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                <select className="w-full px-3 py-2 border rounded-lg text-sm" defaultValue={institute?.language || 'en'}>
                  <option value="en">English</option>
                  <option value="ar">Arabic</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border shadow-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <Shield className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="font-semibold">Subscription</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Current Plan</p>
              <p className="text-lg font-semibold capitalize">{institute?.subscription_plan || 'N/A'}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Status</p>
              <p className="text-lg font-semibold capitalize">{institute?.status || 'N/A'}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Expires</p>
              <p className="text-lg font-semibold">{institute?.subscription_expires_at ? new Date(institute.subscription_expires_at).toLocaleDateString() : 'N/A'}</p>
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
