import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://rehbil-labs-option-2.xtravagant641.chatgpt.site'),
  title: 'REHBIL LABS — Performance PC Hardware Pakistan',
  description: 'Shop PC components, plan compatible builds, and get real hardware advice from Pakistan’s official AsiaHorse distributor.',
  icons: { icon: '/rehbil-mark.jpg' },
  openGraph: {
    title: 'REHBIL LABS — Built to perform. Made to be yours.',
    description: 'Performance PC hardware, compatible builds, and real support across Pakistan.',
    type: 'website',
    url: 'https://rehbil-labs-option-2.xtravagant641.chatgpt.site',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'REHBIL LABS — Built to perform. Made to be yours.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'REHBIL LABS — Built to perform. Made to be yours.',
    description: 'Performance PC hardware, compatible builds, and real support across Pakistan.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
