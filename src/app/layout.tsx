import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AIOpsLab - Build Autonomous AIOps Agents',
  description: 'A holistic framework to design, develop, and evaluate autonomous cloud operations agents. Deploy microservice environments, inject faults, and benchmark your AI solutions.',
  keywords: ['AIOps', 'Machine Learning', 'Cloud Operations', 'Autonomous Agents', 'Microsoft'],
  authors: [{ name: 'Microsoft' }],
  openGraph: {
    title: 'AIOpsLab - Build Autonomous AIOps Agents',
    description: 'A holistic framework to design, develop, and evaluate autonomous cloud operations agents.',
    type: 'website',
    url: 'https://microsoft.github.io/AIOpsLab/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AIOpsLab - Build Autonomous AIOps Agents',
    description: 'A holistic framework to design, develop, and evaluate autonomous cloud operations agents.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
