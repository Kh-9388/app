'use client';

import { EntityPage } from '@/presentation/components/ui/EntityPage';
import type { Assignment } from '@/domain/types';

const columns = [
  { key: 'title', header: 'Title' },
  {
    key: 'type',
    header: 'Type',
    render: (item: Assignment) => <span className="capitalize">{item.type}</span>,
  },
  { key: 'max_score', header: 'Max Score' },
  { key: 'weight', header: 'Weight' },
  {
    key: 'is_published',
    header: 'Published',
    render: (item: Assignment) => (
      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
        item.is_published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
      }`}>{item.is_published ? 'Yes' : 'No'}</span>
    ),
  },
  { key: 'due_date', header: 'Due Date' },
];

export default function AssignmentsPage() {
  return (
    <EntityPage<Assignment>
      title="Assignments"
      description="View assignments"
      tableName="assignments"
      columns={columns}
      allowedRoles={['super_admin', 'institute_manager', 'teacher', 'student', 'parent']}
    />
  );
}
