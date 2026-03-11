import { Github, Star, GitFork, ExternalLink } from 'lucide-react';
import type { GitHubStats } from '@/lib/github';
import { HeroAnimation } from '@/components/HeroAnimation';

interface HeroSectionProps {
  stats: GitHubStats;
}

export function HeroSection({ stats }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/80 border border-slate-700 mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm text-slate-300">Open Source Framework by Microsoft</span>
        </div>

        {/* Main heading */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
          <span className="text-white">Build </span>
          <span className="text-gradient">Autonomous AIOps</span>
          <br />
          <span className="text-white">Agents</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl sm:text-2xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
          A holistic framework to design, develop, and evaluate autonomous cloud operations agents.
          Deploy microservice environments, inject faults, and benchmark your AI solutions.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="https://github.com/microsoft/AIOpsLab"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex items-center gap-2"
          >
            <Github className="w-5 h-5" />
            Get Started
          </a>
          <a
            href="#quick-start"
            className="btn-secondary flex items-center gap-2"
          >
            View Documentation
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* GitHub Stats */}
        <div className="flex flex-wrap justify-center gap-8 text-sm mb-16">
          <a
            href="https://github.com/microsoft/AIOpsLab/stargazers"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors"
          >
            <Star className="w-5 h-5" />
            <span className="font-semibold text-white">{stats.stars.toLocaleString()}</span>
            <span>Stars</span>
          </a>
          <a
            href="https://github.com/microsoft/AIOpsLab/network/members"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors"
          >
            <GitFork className="w-5 h-5" />
            <span className="font-semibold text-white">{stats.forks.toLocaleString()}</span>
            <span>Forks</span>
          </a>
          <div className="flex items-center gap-2 text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-white">{stats.openIssues}</span>
            <span>Open Issues</span>
          </div>
        </div>

        {/* Architecture Animation */}
        <HeroAnimation />
      </div>
    </section>
  );
}
