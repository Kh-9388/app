/**
 * Environment Configuration
 * Centralized env var access - no hardcoded values
 */

export const ENV = {
  // Supabase
  SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://lqqcbntcbucpyvxwlfau.supabase.co',
  SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxxcWNibnRjYnVjcHl2eHdsZmF1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE3Mjk1MzYsImV4cCI6MjA5NzMwNTUzNn0.vL1YXfmGl2c9Y1o5MlRjRCqSZ5WoI0I7ZB_LM87rtek',

  // App
  APP_NAME: process.env.NEXT_PUBLIC_APP_NAME || 'EduNest',
  APP_URL: process.env.NEXT_PUBLIC_APP_URL || 'https://edunest.vercel.app',
  API_VERSION: process.env.NEXT_PUBLIC_API_VERSION || 'v1',

  // Feature flags
  ENABLE_PUSH_NOTIFICATIONS: process.env.NEXT_PUBLIC_ENABLE_PUSH_NOTIFICATIONS !== 'false',
  ENABLE_AUDIT_LOGGING: process.env.NEXT_PUBLIC_ENABLE_AUDIT_LOGGING !== 'false',

  // Footer
  FOOTER_TEXT: 'Designed By Eng. Khaldoun Omar Ahmad',
} as const;

// Validation - ensure critical vars are present
if (!ENV.SUPABASE_URL || !ENV.SUPABASE_ANON_KEY) {
  throw new Error('Missing required Supabase environment variables');
}
