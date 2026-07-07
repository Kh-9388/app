'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/infrastructure/supabase/client';
import type { PaginationParams, PaginatedResult } from '@/domain/types';

export function useData<T extends object>(tableName: string, initialFilters?: Record<string, unknown>) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false,
  });
  const supabase = createClient();

  const fetchData = useCallback(async (params: PaginationParams = { page: 1, limit: 20 }) => {
    setLoading(true);
    setError(null);

    try {
      const { page, limit, search, sortBy, sortOrder } = params;
      const from = (page - 1) * limit;
      const to = from + limit - 1;

      let query = supabase
        .from(tableName)
        .select('*', { count: 'exact' });

      // Apply initial filters
      if (initialFilters) {
        Object.entries(initialFilters).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            query = query.eq(key, value);
          }
        });
      }

      // Apply search
      if (search) {
        query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%,full_name.ilike.%${search}%`);
      }

      // Apply sorting
      if (sortBy) {
        query = query.order(sortBy, { ascending: sortOrder === 'asc' });
      } else {
        query = query.order('created_at', { ascending: false });
      }

      const { data: result, error: queryError, count } = await query.range(from, to);

      if (queryError) throw queryError;

      const total = count || 0;
      setData((result || []) as T[]);
      setPagination({
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [supabase, tableName, initialFilters]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const create = async (data: unknown) => {
    const { error: createError } = await supabase
      .from(tableName)
      .insert(data as Record<string, unknown>);

    if (createError) throw createError;
    await fetchData();
  };

  const update = async (id: string, data: unknown) => {
    const { error: updateError } = await supabase
      .from(tableName)
      .update(data as Record<string, unknown>)
      .eq('id', id);

    if (updateError) throw updateError;
    await fetchData();
  };

  const remove = async (id: string) => {
    const { error: deleteError } = await supabase
      .from(tableName)
      .delete()
      .eq('id', id);

    if (deleteError) throw deleteError;
    await fetchData();
  };

  return { data, loading, error, pagination, fetchData, create, update, remove };
}
