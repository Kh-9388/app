'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/infrastructure/supabase/client';
import type { User, Institute } from '@/domain/types';

interface AuthState {
  user: User | null;
  institute: Institute | null;
  loading: boolean;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({ user: null, institute: null, loading: true });
  const supabase = createClient();

  const fetchProfile = useCallback(async (userId: string) => {
    const { data: userData } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (userData) {
      const user = userData as User;
      let institute: Institute | null = null;

      if (user.institute_id) {
        const { data: instData } = await supabase
          .from('institutes')
          .select('*')
          .eq('id', user.institute_id)
          .single();
        institute = instData as Institute | null;
      }

      setState({ user, institute, loading: false });
    } else {
      setState({ user: null, institute: null, loading: false });
    }
  }, [supabase]);

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        await fetchProfile(session.user.id);
      } else {
        setState({ user: null, institute: null, loading: false });
      }
    };

    init();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setState({ user: null, institute: null, loading: false });
      }
    });

    return () => subscription.unsubscribe();
  }, [supabase, fetchProfile]);

  const login = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error?.message || null };
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setState({ user: null, institute: null, loading: false });
    window.location.href = '/login';
  };

  const getDashboardPath = (role: string): string => {
    switch (role) {
      case 'super_admin': return '/admin/dashboard';
      case 'institute_manager': return '/manager/dashboard';
      case 'teacher': return '/teacher/dashboard';
      case 'student': return '/student/dashboard';
      case 'parent': return '/parent/dashboard';
      default: return '/login';
    }
  };

  return { ...state, login, logout, getDashboardPath };
}
