/**
 * Auth Service - Client-side only
 * All server-side auth is handled via hooks
 */

import type { User, Institute } from '@/domain/types';

export function getDashboardPathByRole(role: string): string {
  switch (role) {
    case 'super_admin': return '/admin/dashboard';
    case 'institute_manager': return '/manager/dashboard';
    case 'teacher': return '/teacher/dashboard';
    case 'student': return '/student/dashboard';
    case 'parent': return '/parent/dashboard';
    default: return '/login';
  }
}

export type { User, Institute };
