# EduNest - Multi-Tenant SaaS Educational Institute Management Platform

**Version**: 1.0.0  
**Designed By**: Eng. Khaldoun Omar Ahmad  
**Deployment**: https://fhm3nmjgniyga.kimi.page

---

## Overview

EduNest is a comprehensive, production-ready multi-tenant SaaS platform for educational institute management. Built with modern web technologies and following Clean Architecture principles, it supports multiple roles, full CRUD operations, real-time notifications, audit logging, and responsive dashboards.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 (Strict Mode) |
| Styling | Tailwind CSS 3 |
| UI Components | shadcn/ui |
| Backend/DB | Supabase (PostgreSQL + Auth) |
| Validation | Zod |
| Charts | Recharts |
| Icons | Lucide React |
| State Management | React Hooks + Context |

---

## Architecture

```
src/
├── domain/              # Enterprise business rules (types, entities)
│   ├── types/           # All TypeScript types and interfaces
│   └── entities/        # Domain entities
├── application/         # Application business rules
│   ├── hooks/           # React hooks (useAuth, useData, useDashboard)
│   ├── services/        # Business logic services
│   └── validators/      # Zod validation schemas
├── infrastructure/      # External concerns
│   ├── config/          # Environment configuration
│   ├── supabase/        # Supabase clients (browser + server)
│   └── repositories/    # Data access layer
└── presentation/        # UI layer
    ├── components/      # React components
    │   ├── ui/          # Reusable UI (DataTable, StatCard, EntityPage)
    │   ├── layout/      # Layout components (Sidebar, Header, Footer, AuthGuard, DashboardLayout)
    │   └── forms/       # Form components
    └── app/             # Next.js App Router pages
```

---

## Features

### Multi-Role Authentication (5 Roles)
- **Super Admin**: Cross-tenant access, manage all institutes, view audit logs
- **Institute Manager**: Full access within their institute
- **Teacher**: Manage courses, attendance, grades, assignments
- **Student**: View courses, schedules, grades, assignments
- **Parent**: View children's attendance, grades, and notifications

### 14 Management Modules
1. **Institutes** - Multi-tenant root entity
2. **Users** - Platform-wide user management
3. **Teachers** - Teacher profiles and assignments
4. **Students** - Student enrollment and academic status
5. **Parents** - Parent-child relationships
6. **Subjects** - Academic subject catalog
7. **Courses** - Course offerings with enrollment tracking
8. **Enrollments** - Student-course enrollment management
9. **Schedules** - Class scheduling (weekly/recurring)
10. **Attendance** - Daily attendance tracking
11. **Assignments** - Homework, quizzes, exams, projects
12. **Grades** - Gradebook with percentage and letter grades
13. **Notifications** - In-app notification system
14. **Audit Logs** - Complete audit trail

### 5 Role-Based Dashboards
- **Admin Dashboard**: Platform-wide analytics, subscription plans, recent audit logs
- **Manager Dashboard**: Institute stats, enrollment progress, today's attendance
- **Teacher Dashboard**: My courses, upcoming classes, pending grades, total students
- **Student Dashboard**: Enrolled courses, recent grades, pending assignments, attendance rate
- **Parent Dashboard**: Children overview, recent grades, attendance records

### Data Table Features
- Sorting, searching, pagination
- Role-based data filtering
- Responsive design
- Empty states and loading indicators

---

## Database Schema (19 Tables)

| Table | Description |
|-------|-------------|
| `institutes` | Tenant root - educational institutes |
| `users` | Platform users with roles |
| `teachers` | Teacher profiles |
| `students` | Student profiles |
| `parents` | Parent profiles |
| `parent_student` | Parent-student relationships |
| `subjects` | Academic subjects |
| `courses` | Course offerings |
| `enrollments` | Student enrollments |
| `schedules` | Class schedules |
| `attendance` | Attendance records |
| `assignments` | Course assignments |
| `grades` | Student grades |
| `notifications` | Push + in-app notifications |
| `audit_logs` | Audit trail |
| `files` | File uploads (3MB max) |
| `push_tokens` | Expo push tokens |
| `settings` | Per-institute settings |
| `subscription_plans` | Plan reference data |

---

## RLS Policies

All 19 tables have Row Level Security enabled with role-based policies:
- **Super Admin**: Full cross-tenant access
- **Institute Manager**: Full access within their institute
- **Teacher**: Access to own courses and related students
- **Student**: Access to own data only
- **Parent**: Access to linked children's data

---

## API Endpoints

Full REST API with:
- CRUD operations for all 19 entities
- Pagination (page, limit)
- Search and filtering
- Sorting (sort_by, sort_order)
- Role-based access control

---

## Validation

All forms use Zod validation schemas:
- Login form (email, password)
- Institute CRUD
- User CRUD
- Teacher, Student, Parent CRUD
- Subject, Course CRUD
- Enrollment, Schedule CRUD
- Attendance, Assignment, Grade CRUD

---

## Getting Started

### Prerequisites
- Node.js 20+
- Supabase account

### Environment Variables
```env
NEXT_PUBLIC_SUPABASE_URL=https://lqqcbntcbucpyvxwlfau.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXT_PUBLIC_APP_NAME=EduNest
NEXT_PUBLIC_APP_URL=https://edunest.vercel.app
```

### Installation
```bash
npm install
npm run dev
```

### Build
```bash
npm run build
```

---

## Deployment

### Cloudflare Pages
```bash
# Build for static export
npm run build

# Deploy dist/ folder to Cloudflare Pages
```

### Supabase Setup
1. Create new Supabase project
2. Run the SQL schema (see `20_SQL_DDL.sql`)
3. Apply RLS policies (see `21_RLS_Policies.sql`)
4. Seed data (see `26_Data_Seed.sql`)

---

## License

Copyright (c) 2025 EduNest. All rights reserved.  
**Designed By Eng. Khaldoun Omar Ahmad**
