'use client';

import { EntityPage } from '@/presentation/components/ui/EntityPage';
import type { AuditLog } from '@/domain/types';

const columns = [
  {
    key: 'action',
    header: 'Action',
    render: (item: AuditLog) => (
      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
        item.action === 'create' ? 'bg-green-100 text-green-700' :
        item.action === 'update' ? 'bg-blue-100 text-blue-700' :
        item.action === 'delete' ? 'bg-red-100 text-red-700' :
        item.action === 'login' ? 'bg-purple-100 text-purple-700' :
        'bg-gray-100 text-gray-700'
      }`}>{item.action}</span>
    ),
  },
  { key: 'entity', header: 'Entity' },
  { key: 'actor_email', header: 'Actor' },
  {
    key: 'severity',
    header: 'Severity',
    render: (item: AuditLog) => (
      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
        item.severity === 'critical' ? 'bg-red-100 text-red-700' :
        item.severity === 'error' ? 'bg-orange-100 text-orange-700' :
        item.severity === 'warning' ? 'bg-amber-100 text-amber-700' :
        'bg-gray-100 text-gray-700'
      }`}>{item.severity}</span>
    ),
  },
  { key: 'created_at', header: 'Time' },
];

export default function AuditLogsPage() {
  return (
    <EntityPage<AuditLog>
      title="Audit Logs"
      description="System audit trail"
      tableName="audit_logs"
      columns={columns}
      allowedRoles={['super_admin', 'institute_manager']}
    />
  );
}
