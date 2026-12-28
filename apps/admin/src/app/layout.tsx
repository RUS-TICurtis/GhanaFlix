import type { Metadata } from 'next';
import { AdminSidebar } from '@/components/AdminSidebar';
import './globals.css';

export const metadata: Metadata = {
  title: 'GhanaFlix Admin — Moderation & Rights Portal',
  description: 'Studio verification, movie publishing, territory rights, and TGMDB moderation portal.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-obsidian text-text-primary antialiased">
        <div className="flex min-h-screen">
          <AdminSidebar />
          <main className="flex-1 min-w-0 px-6 py-8 lg:px-10">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
