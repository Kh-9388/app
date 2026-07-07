'use client';

import { EntityPage } from '@/presentation/components/ui/EntityPage';
import type { Attendance } from '@/domain/types';

const columns = [
  { key: 'student_id', header: 'Student ID' },
  { key: 'course_id', header: 'Course ID' },
  { key: 'session_date', header: 'Date' },
  {
    key: 'status',
    header: 'Status',
    render: (item: Attendance) => (
      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
        item.status === 'present' ? 'bg-green-100 text-green-700' :
        item.status === 'absent' ? 'bg-red-100 text-red-700' :
        item.status === 'late' ? 'bg-amber-100 text-amber-700' :
        'bg-blue-100 text-blue-700'
      }`}>{item.status}</span>
    ),
  },
  { key: 'notes', header: 'Notes' },
];

export default function AttendancePage() {
  return (
    <EntityPage<Attendance>
      title="Attendance"
      description="View attendance records"
      tableName="attendance"
      columns={columns}
      allowedRoles={['super_admin', 'institute_manager', 'teacher', 'student', 'parent']}
    />
  );
}
