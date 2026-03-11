import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/sections/HeroSection';
import { FeaturesSection } from '@/sections/FeaturesSection';
import { ArchitectureSection } from '@/sections/ArchitectureSection';
import { QuickStartSection } from '@/sections/QuickStartSection';
import { GitHubIntegrationSection } from '@/sections/GitHubIntegrationSection';
import { getRepoStats, getContributors, getLatestCommit } from '@/lib/github';

// ISR: Revalidate every hour
export const revalidate = 3600;

export default async function Home() {
  // Fetch GitHub data on server
  const [stats, contributors, latestCommit] = await Promise.all([
    getRepoStats(),
    getContributors(12),
    getLatestCommit(),
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      <Navbar />
      <main>
        <HeroSection stats={stats} />
        <FeaturesSection />
        <ArchitectureSection />
        <QuickStartSection />
        <GitHubIntegrationSection
          stats={stats}
          contributors={contributors}
          latestCommit={latestCommit}
        />
      </main>
      <Footer />
    </div>
  );
}
