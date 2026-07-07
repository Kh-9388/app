'use client';

import { EntityPage } from '@/presentation/components/ui/EntityPage';
import { useAuth } from '@/application/hooks/useAuth';
import type { Subject } from '@/domain/types';

const columns = [
  { key: 'name', header: 'Name' },
  { key: 'code', header: 'Code' },
  { key: 'credits', header: 'Credits' },
  {
    key: 'is_active',
    header: 'Active',
    render: (item: Subject) => (
      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
        item.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
      }`}>{item.is_active ? 'Yes' : 'No'}</span>
    ),
  },
];

export default function SubjectsPage() {
  const { user } = useAuth();
  const filters = user?.role === 'institute_manager' && user?.institute_id
    ? { institute_id: user.institute_id }
    : undefined;

  return (
    <EntityPage<Subject>
      title="Subjects"
      description="Manage subjects"
      tableName="subjects"
      columns={columns}
      allowedRoles={['super_admin', 'institute_manager']}
      filters={filters}
    />
  );
}
