'use client';

import { EntityPage } from '@/presentation/components/ui/EntityPage';
import { useAuth } from '@/application/hooks/useAuth';
import type { User } from '@/domain/types';

const columns = [
  { key: 'full_name', header: 'Name' },
  { key: 'email', header: 'Email' },
  {
    key: 'role',
    header: 'Role',
    render: (item: User) => (
      <span className="capitalize text-xs px-2 py-0.5 bg-gray-100 rounded-full">
        {item.role.replace('_', ' ')}
      </span>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    render: (item: User) => (
      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
        item.status === 'active' ? 'bg-green-100 text-green-700' :
        item.status === 'pending' ? 'bg-amber-100 text-amber-700' :
        item.status === 'suspended' ? 'bg-red-100 text-red-700' :
        'bg-gray-100 text-gray-700'
      }`}>{item.status}</span>
    ),
  },
  { key: 'phone', header: 'Phone' },
];

export default function UsersPage() {
  const { user } = useAuth();
  const filters = user?.role === 'institute_manager' && user?.institute_id
    ? { institute_id: user.institute_id }
    : undefined;

  return (
    <EntityPage<User>
      title="Users"
      description="Manage users"
      tableName="users"
      columns={columns}
      allowedRoles={['super_admin', 'institute_manager']}
      filters={filters}
    />
  );
}
