'use client';

import { ENV } from '@/infrastructure/config/env';

export function Footer() {
  return (
    <footer className="border-t bg-white py-4 px-6">
      <div className="flex items-center justify-center">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} {ENV.APP_NAME}. {ENV.FOOTER_TEXT}
        </p>
      </div>
    </footer>
  );
}
