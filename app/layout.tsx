import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'To-Do List Application',
  description: 'PES University WAF-II Experiential Learning Unit-4 Project 3',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
