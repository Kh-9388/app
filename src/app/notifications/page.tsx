'use client';

import { EntityPage } from '@/presentation/components/ui/EntityPage';
import type { Notification } from '@/domain/types';

const columns = [
  { key: 'title', header: 'Title' },
  {
    key: 'type',
    header: 'Type',
    render: (item: Notification) => <span className="capitalize">{item.type.replace('_', ' ')}</span>,
  },
  {
    key: 'priority',
    header: 'Priority',
    render: (item: Notification) => (
      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
        item.priority === 'urgent' ? 'bg-red-100 text-red-700' :
        item.priority === 'high' ? 'bg-orange-100 text-orange-700' :
        item.priority === 'normal' ? 'bg-blue-100 text-blue-700' :
        'bg-gray-100 text-gray-700'
      }`}>{item.priority}</span>
    ),
  },
  {
    key: 'is_read',
    header: 'Read',
    render: (item: Notification) => item.is_read ? 'Yes' : 'No',
  },
  { key: 'created_at', header: 'Created' },
];

export default function NotificationsPage() {
  return (
    <EntityPage<Notification>
      title="Notifications"
      description="View notifications"
      tableName="notifications"
      columns={columns}
      allowedRoles={['super_admin', 'institute_manager', 'teacher', 'student', 'parent']}
    />
  );
}
