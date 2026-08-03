import type { Metadata, Viewport } from 'next';
import './globals.css';
import MotionProviders from '@/components/MotionProviders';

export const metadata: Metadata = {
  title: 'Fadil Faisal — Developer',
  description:
    'Portfolio of Fadil Faisal — BCA @ Yenepoya University. Machine learning, mobile apps, and agentic systems, end to end.',
};

export const viewport: Viewport = {
  themeColor: '#0B1220',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-ink text-paper font-sans antialiased">
        <MotionProviders>{children}</MotionProviders>
      </body>
    </html>
  );
}
