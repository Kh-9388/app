'use client';

import { EntityPage } from '@/presentation/components/ui/EntityPage';
import type { Grade } from '@/domain/types';

const columns = [
  { key: 'student_id', header: 'Student ID' },
  { key: 'course_id', header: 'Course ID' },
  {
    key: 'grade',
    header: 'Grade',
    render: (item: Grade) => `${item.grade}/${item.max_grade}`,
  },
  {
    key: 'percentage',
    header: 'Percentage',
    render: (item: Grade) => (
      <span className={`font-medium ${
        item.percentage >= 80 ? 'text-green-600' :
        item.percentage >= 60 ? 'text-amber-600' : 'text-red-600'
      }`}>{item.percentage}%</span>
    ),
  },
  {
    key: 'letter_grade',
    header: 'Letter',
    render: (item: Grade) => (
      <span className={`inline-flex px-2 py-0.5 rounded text-xs font-bold ${
        item.letter_grade === 'A' ? 'bg-green-100 text-green-700' :
        item.letter_grade === 'B' ? 'bg-blue-100 text-blue-700' :
        item.letter_grade === 'C' ? 'bg-amber-100 text-amber-700' :
        item.letter_grade === 'D' ? 'bg-orange-100 text-orange-700' :
        'bg-red-100 text-red-700'
      }`}>{item.letter_grade}</span>
    ),
  },
  {
    key: 'is_final',
    header: 'Final',
    render: (item: Grade) => item.is_final ? 'Yes' : 'No',
  },
];

export default function GradesPage() {
  return (
    <EntityPage<Grade>
      title="Grades"
      description="View grades"
      tableName="grades"
      columns={columns}
      allowedRoles={['super_admin', 'institute_manager', 'teacher', 'student', 'parent']}
    />
  );
}
