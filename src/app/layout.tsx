import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EduNest - Multi-Tenant SaaS Educational Institute Management Platform",
  description: "Manage institutes, teachers, students, parents, courses, schedules, attendance, and grades - all in one platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
