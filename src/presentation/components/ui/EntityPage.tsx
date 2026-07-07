'use client';

import { useState } from 'react';
import { AuthGuard } from '@/presentation/components/layout/AuthGuard';
import { DataTable } from '@/presentation/components/ui/DataTable';
import { useData } from '@/application/hooks/useData';
import type { UserRole } from '@/domain/types';

interface Column<T> {
  key: string;
  header: string;
  render?: (item: T) => React.ReactNode;
}

interface EntityPageProps<T extends { id: string }> {
  title: string;
  description: string;
  tableName: string;
  columns: Column<T>[];
  allowedRoles: UserRole[];
  filters?: Record<string, unknown>;
}

export function EntityPage<T extends { id: string }>({
  title,
  description,
  tableName,
  columns,
  allowedRoles,
  filters,
}: EntityPageProps<T>) {
  const { data, loading, pagination, fetchData } = useData<T>(tableName, filters);
  const [search, setSearch] = useState('');

  const handleSearch = (value: string) => {
    setSearch(value);
    fetchData({ page: 1, limit: 20, search: value });
  };

  const handlePageChange = (page: number) => {
    fetchData({ page, limit: 20, search });
  };

  return (
    <AuthGuard allowedRoles={allowedRoles}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          <p className="text-gray-500">{description}</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
          </div>
        ) : (
          <DataTable
            title={`All ${title}`}
            columns={columns}
            data={data}
            pagination={pagination}
            onSearch={handleSearch}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </AuthGuard>
  );
}
