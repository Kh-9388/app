'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/application/hooks/useAuth';

export default function DashboardRedirectPage() {
  const router = useRouter();
  const { user, loading, getDashboardPath } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      const path = getDashboardPath(user.role);
      router.push(path);
    }
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router, getDashboardPath]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
    </div>
  );
}
