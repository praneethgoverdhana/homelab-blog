import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Efficient Homelab | Unraid & Self-Hosting Guides',
  description: 'Build a power-efficient homelab with Unraid. Server-grade performance without the server-grade power bill.',
  keywords: ['homelab', 'unraid', 'self-hosting', 'nas', 'power efficient', 'mini pc'],
  authors: [{ name: 'Efficient Homelab' }],
  openGraph: {
    title: 'Efficient Homelab',
    description: 'Power-efficient homelab guides and tutorials',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}