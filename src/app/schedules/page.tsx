'use client';

import { EntityPage } from '@/presentation/components/ui/EntityPage';
import type { Schedule } from '@/domain/types';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const columns = [
  {
    key: 'day_of_week',
    header: 'Day',
    render: (item: Schedule) => days[item.day_of_week] || 'Unknown',
  },
  { key: 'start_time', header: 'Start' },
  { key: 'end_time', header: 'End' },
  { key: 'room_name', header: 'Room' },
  { key: 'building', header: 'Building' },
  {
    key: 'is_recurring',
    header: 'Recurring',
    render: (item: Schedule) => item.is_recurring ? 'Yes' : 'No',
  },
];

export default function SchedulesPage() {
  return (
    <EntityPage<Schedule>
      title="Schedules"
      description="View class schedules"
      tableName="schedules"
      columns={columns}
      allowedRoles={['super_admin', 'institute_manager', 'teacher', 'student', 'parent']}
    />
  );
}
