import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Typeface Brief',
  description: 'Create typeface design briefs with brand personality, medium, and legibility needs.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  );
}
