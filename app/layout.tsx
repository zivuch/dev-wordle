import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dev Wordle - Programming Terms Wordle Game',
  description: 'Test your programming vocabulary! Guess the dev term in 6 tries. A Wordle variant for developers.',
  keywords: ['wordle', 'game', 'programming', 'developer', 'coding', 'puzzle'],
  authors: [{ name: 'Dev Wordle' }],
  openGraph: {
    title: 'Dev Wordle - Programming Terms Wordle Game',
    description: 'Test your programming vocabulary! Guess the dev term in 6 tries.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Dev Wordle',
    description: 'Test your programming vocabulary! Guess the dev term in 6 tries.',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
