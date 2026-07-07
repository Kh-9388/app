
import { createClient } from '@/infrastructure/supabase/server';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { PaginationParams, PaginatedResult } from '@/domain/types';

// Generic CRUD service using Repository Pattern
class Repository<T extends Record<string, unknown> | object> {
  constructor(
    private supabase: SupabaseClient,
    private tableName: string
  ) {}

  async findAll(params: PaginationParams & Record<string, unknown> = { page: 1, limit: 20 }): Promise<PaginatedResult<T>> {
    const { page, limit, search, sortBy, sortOrder, ...filters } = params;
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    let query = this.supabase
      .from(this.tableName)
      .select('*', { count: 'exact' });

    // Apply filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        query = query.eq(key, value);
      }
    });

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

    const { data, error, count } = await query.range(from, to);

    if (error) throw error;

    const total = count || 0;

    return {
      data: (data || []) as T[],
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1,
      },
    };
  }

  async findById(id: string): Promise<T | null> {
    const { data, error } = await this.supabase
      .from(this.tableName)
      .select('*')
      .eq('id', id)
      .single();

    if (error) return null;
    return data as T;
  }

  async create(data: unknown): Promise<T> {
    const { data: result, error } = await this.supabase
      .from(this.tableName)
      .insert(data as Record<string, unknown>)
      .select()
      .single();

    if (error) throw error;
    return result as T;
  }

  async update(id: string, data: unknown): Promise<T> {
    const { data: result, error } = await this.supabase
      .from(this.tableName)
      .update(data as Record<string, unknown>)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return result as T;
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.supabase
      .from(this.tableName)
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
}

// Service factory
export async function createService<T extends Record<string, unknown> | object>(tableName: string) {
  const supabase = await createClient();
  return new Repository<T>(supabase, tableName);
}
