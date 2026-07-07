'use client';

import { EntityPage } from '@/presentation/components/ui/EntityPage';
import type { Institute } from '@/domain/types';

const columns = [
  { key: 'name', header: 'Name' },
  { key: 'slug', header: 'Slug' },
  {
    key: 'status',
    header: 'Status',
    render: (item: Institute) => (
      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
        item.status === 'active' ? 'bg-green-100 text-green-700' :
        item.status === 'suspended' ? 'bg-red-100 text-red-700' :
        'bg-gray-100 text-gray-700'
      }`}>{item.status}</span>
    ),
  },
  {
    key: 'subscription_plan',
    header: 'Plan',
    render: (item: Institute) => (
      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
        item.subscription_plan === 'pro' ? 'bg-purple-100 text-purple-700' :
        item.subscription_plan === 'basic' ? 'bg-blue-100 text-blue-700' :
        'bg-gray-100 text-gray-700'
      }`}>{item.subscription_plan}</span>
    ),
  },
  { key: 'email', header: 'Email' },
  { key: 'phone', header: 'Phone' },
];

export default function InstitutesPage() {
  return (
    <EntityPage<Institute>
      title="Institutes"
      description="Manage all institutes on the platform"
      tableName="institutes"
      columns={columns}
      allowedRoles={['super_admin']}
    />
  );
}
