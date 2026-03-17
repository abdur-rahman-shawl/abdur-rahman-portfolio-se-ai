import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL ?? 'https://example.com'),
  title: {
    default: 'Abdur Rahman | GenAI Engineer',
    template: '%s | Abdur Rahman',
  },
  description:
    'Portfolio of Abdur Rahman, software engineer focused on GenAI systems, semantic search, and production AI products.',
  openGraph: {
    title: 'Abdur Rahman | GenAI Engineer',
    description:
      'Production-grade GenAI engineering, semantic retrieval systems, and premium product execution.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdur Rahman | GenAI Engineer',
    description:
      'Production-grade GenAI engineering, semantic retrieval systems, and premium product execution.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${cormorant.variable}`}>
      <body className="bg-[var(--color-bg)] text-[var(--color-ink)] antialiased">
        <SmoothScroll>
          <CustomCursor />
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
