'use client';

import { EntityPage } from '@/presentation/components/ui/EntityPage';
import { useAuth } from '@/application/hooks/useAuth';
import type { Parent } from '@/domain/types';

const columns = [
  {
    key: 'relationship',
    header: 'Relationship',
    render: (item: Parent) => <span className="capitalize">{item.relationship || 'N/A'}</span>,
  },
  { key: 'occupation', header: 'Occupation' },
  { key: 'address', header: 'Address' },
  { key: 'work_phone', header: 'Work Phone' },
];

export default function ParentsPage() {
  const { user } = useAuth();
  const filters = user?.role === 'institute_manager' && user?.institute_id
    ? { institute_id: user.institute_id }
    : undefined;

  return (
    <EntityPage<Parent>
      title="Parents"
      description="Manage parents"
      tableName="parents"
      columns={columns}
      allowedRoles={['super_admin', 'institute_manager']}
      filters={filters}
    />
  );
}
