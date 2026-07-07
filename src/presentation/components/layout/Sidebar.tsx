'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Building2,
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  ClipboardCheck,
  Award,
  FileText,
  Bell,
  Shield,
  Settings,
  X,
} from 'lucide-react';
import type { UserRole } from '@/domain/types';

interface SidebarProps {
  role: UserRole | null;
  isOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, roles: ['super_admin', 'institute_manager', 'teacher', 'student', 'parent'] },
  { href: '/institutes', label: 'Institutes', icon: <Building2 className="w-5 h-5" />, roles: ['super_admin'] },
  { href: '/users', label: 'Users', icon: <Users className="w-5 h-5" />, roles: ['super_admin', 'institute_manager'] },
  { href: '/teachers', label: 'Teachers', icon: <GraduationCap className="w-5 h-5" />, roles: ['super_admin', 'institute_manager'] },
  { href: '/students', label: 'Students', icon: <Users className="w-5 h-5" />, roles: ['super_admin', 'institute_manager', 'teacher'] },
  { href: '/parents', label: 'Parents', icon: <Users className="w-5 h-5" />, roles: ['super_admin', 'institute_manager'] },
  { href: '/subjects', label: 'Subjects', icon: <BookOpen className="w-5 h-5" />, roles: ['super_admin', 'institute_manager'] },
  { href: '/courses', label: 'Courses', icon: <BookOpen className="w-5 h-5" />, roles: ['super_admin', 'institute_manager', 'teacher', 'student', 'parent'] },
  { href: '/schedules', label: 'Schedules', icon: <Calendar className="w-5 h-5" />, roles: ['super_admin', 'institute_manager', 'teacher', 'student', 'parent'] },
  { href: '/attendance', label: 'Attendance', icon: <ClipboardCheck className="w-5 h-5" />, roles: ['super_admin', 'institute_manager', 'teacher', 'student', 'parent'] },
  { href: '/assignments', label: 'Assignments', icon: <FileText className="w-5 h-5" />, roles: ['super_admin', 'institute_manager', 'teacher', 'student', 'parent'] },
  { href: '/grades', label: 'Grades', icon: <Award className="w-5 h-5" />, roles: ['super_admin', 'institute_manager', 'teacher', 'student', 'parent'] },
  { href: '/notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" />, roles: ['super_admin', 'institute_manager', 'teacher', 'student', 'parent'] },
  { href: '/audit-logs', label: 'Audit Logs', icon: <Shield className="w-5 h-5" />, roles: ['super_admin', 'institute_manager'] },
  { href: '/settings', label: 'Settings', icon: <Settings className="w-5 h-5" />, roles: ['super_admin', 'institute_manager'] },
];

export function Sidebar({ role, isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const filteredItems = navItems.filter(item => role && item.roles.includes(role));

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-64 bg-slate-900 text-white transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:z-auto
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-slate-700">
          <Link href="/dashboard" className="text-xl font-bold text-white">
            EduNest
          </Link>
          <button onClick={onClose} className="lg:hidden p-2 rounded-lg hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100%-4rem)]">
          {filteredItems.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }
                `}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
