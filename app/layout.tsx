import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Power Efficient Homelab - Unraid & Self-Hosting Guides',
  description: 'Build a power-efficient homelab with Unraid. Guides on self-hosting, NAS setup, media servers, and home automation.',
  keywords: ['homelab', 'unraid', 'self-hosting', 'nas', 'home server'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}