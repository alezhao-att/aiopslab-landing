'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/sections/HeroSection';
import { FeaturesSection } from '@/sections/FeaturesSection';
import { ArchitectureSection } from '@/sections/ArchitectureSection';
import { QuickStartSection } from '@/sections/QuickStartSection';
import { CodeExamplesSection } from '@/sections/CodeExamplesSection';
import { BenchmarkSection } from '@/sections/BenchmarkSection';
import { DocumentationSection } from '@/sections/DocumentationSection';

// Default GitHub stats (will be replaced by actual data if fetch succeeds)
const DEFAULT_STARS = 800;
const DEFAULT_FORKS = 120;

export default function Home() {
  const [queryClient] = useState(() => new QueryClient());
  const [stars] = useState(DEFAULT_STARS);
  const [forks] = useState(DEFAULT_FORKS);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
        <Navbar />
        <main>
          <HeroSection stars={stars} forks={forks} />
          <FeaturesSection />
          <ArchitectureSection />
          <QuickStartSection />
          <CodeExamplesSection />
          <BenchmarkSection />
          <DocumentationSection />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
