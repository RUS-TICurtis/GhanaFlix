import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-outfit',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'GhanaFlix — Home of African Cinema & TGMDB',
  description:
    'Stream Ghanaian and Nigerian movies, vertical creator clips, and explore TGMDB — the African entertainment database.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} dark`}>
      <body className="min-h-screen bg-obsidian text-text-primary antialiased selection:bg-gold/30 selection:text-gold">
        {children}
      </body>
    </html>
  );
}
