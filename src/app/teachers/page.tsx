'use client';

import { EntityPage } from '@/presentation/components/ui/EntityPage';
import { useAuth } from '@/application/hooks/useAuth';
import type { Teacher } from '@/domain/types';

const columns = [
  { key: 'employee_id', header: 'Employee ID' },
  { key: 'specialization', header: 'Specialization' },
  { key: 'experience_years', header: 'Experience (Years)' },
  { key: 'hire_date', header: 'Hire Date' },
];

export default function TeachersPage() {
  const { user } = useAuth();
  const filters = user?.role === 'institute_manager' && user?.institute_id
    ? { institute_id: user.institute_id }
    : undefined;

  return (
    <EntityPage<Teacher>
      title="Teachers"
      description="Manage teachers"
      tableName="teachers"
      columns={columns}
      allowedRoles={['super_admin', 'institute_manager']}
      filters={filters}
    />
  );
}
