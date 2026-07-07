'use client';

import { EntityPage } from '@/presentation/components/ui/EntityPage';
import { useAuth } from '@/application/hooks/useAuth';
import type { Course } from '@/domain/types';

const columns = [
  { key: 'name', header: 'Name' },
  { key: 'code', header: 'Code' },
  {
    key: 'status',
    header: 'Status',
    render: (item: Course) => (
      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
        item.status === 'active' ? 'bg-green-100 text-green-700' :
        item.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
        item.status === 'completed' ? 'bg-gray-100 text-gray-700' :
        'bg-red-100 text-red-700'
      }`}>{item.status}</span>
    ),
  },
  {
    key: 'enrolled_count',
    header: 'Enrolled',
    render: (item: Course) => `${item.enrolled_count}/${item.capacity}`,
  },
  { key: 'start_date', header: 'Start Date' },
  { key: 'end_date', header: 'End Date' },
];

export default function CoursesPage() {
  const { user } = useAuth();
  const filters = user?.role === 'institute_manager' && user?.institute_id
    ? { institute_id: user.institute_id }
    : undefined;

  return (
    <EntityPage<Course>
      title="Courses"
      description="Manage courses"
      tableName="courses"
      columns={columns}
      allowedRoles={['super_admin', 'institute_manager', 'teacher', 'student', 'parent']}
      filters={filters}
    />
  );
}
