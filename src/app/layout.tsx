import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AIOpsLab - Microsoft\'s Framework for Autonomous Cloud Operations',
  description: 'A holistic framework to design, develop, and evaluate autonomous AIOps agents. Deploy microservice environments, inject faults, generate workloads, and export telemetry data.',
  keywords: 'AIOps, DevOps, Kubernetes, AI Agents, Autonomous Cloud, Microsoft, Framework',
  authors: [{ name: 'Microsoft' }],
  openGraph: {
    title: 'AIOpsLab - Framework for Autonomous Cloud Operations',
    description: 'Design, develop, and evaluate autonomous AIOps agents',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AIOpsLab',
    description: 'Framework for Autonomous Cloud Operations',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
