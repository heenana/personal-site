import type { Metadata } from 'next';
import { caveat, lora, playfair, plexMono, workSans } from './fonts';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import './globals.css';

export const metadata: Metadata = {
  description:
    'Portfolio of Heena Narottam, Senior Software Engineer building scalable web apps with React, Typescript, Node.js, and modern developer tooling. View projects, experience, and technical work.',
  title:
    'Heena Narottam | Senior Software Engineer | React & Full-Stack Developer',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${workSans.variable} ${playfair.variable} ${lora.variable} ${caveat.variable} ${plexMono.variable}`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
