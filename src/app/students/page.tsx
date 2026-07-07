'use client';

import { EntityPage } from '@/presentation/components/ui/EntityPage';
import { useAuth } from '@/application/hooks/useAuth';
import type { Student } from '@/domain/types';

const columns = [
  { key: 'student_code', header: 'Student Code' },
  { key: 'grade_level', header: 'Grade Level' },
  {
    key: 'gender',
    header: 'Gender',
    render: (item: Student) => <span className="capitalize">{item.gender || 'N/A'}</span>,
  },
  {
    key: 'academic_status',
    header: 'Status',
    render: (item: Student) => (
      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
        item.academic_status === 'active' ? 'bg-green-100 text-green-700' :
        item.academic_status === 'graduated' ? 'bg-blue-100 text-blue-700' :
        item.academic_status === 'suspended' ? 'bg-red-100 text-red-700' :
        'bg-gray-100 text-gray-700'
      }`}>{item.academic_status}</span>
    ),
  },
  { key: 'enrollment_date', header: 'Enrollment Date' },
];

export default function StudentsPage() {
  const { user } = useAuth();
  const filters = user?.role === 'institute_manager' && user?.institute_id
    ? { institute_id: user.institute_id }
    : undefined;

  return (
    <EntityPage<Student>
      title="Students"
      description="Manage students"
      tableName="students"
      columns={columns}
      allowedRoles={['super_admin', 'institute_manager', 'teacher']}
      filters={filters}
    />
  );
}
