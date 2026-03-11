import { Github, Users, GitCommit, Calendar } from 'lucide-react';
import type { GitHubStats, Contributor, CommitInfo } from '@/lib/github';

interface GitHubIntegrationSectionProps {
  stats: GitHubStats;
  contributors: Contributor[];
  latestCommit: CommitInfo | null;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
}

export function GitHubIntegrationSection({ 
  stats, 
  contributors, 
  latestCommit 
}: GitHubIntegrationSectionProps) {
  return (
    <section id="github" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            GitHub <span className="text-gradient">Integration</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Real-time stats from the AIOpsLab repository
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <a
            href="https://github.com/microsoft/AIOpsLab/stargazers"
            target="_blank"
            rel="noopener noreferrer"
            className="card-glow rounded-xl p-6 text-center group hover:border-yellow-500/50"
          >
            <Github className="w-8 h-8 text-yellow-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <p className="text-3xl font-bold text-white mb-1">{stats.stars.toLocaleString()}</p>
            <p className="text-sm text-slate-400">Stars</p>
          </a>

          <a
            href="https://github.com/microsoft/AIOpsLab/network/members"
            target="_blank"
            rel="noopener noreferrer"
            className="card-glow rounded-xl p-6 text-center group hover:border-purple-500/50"
          >
            <Github className="w-8 h-8 text-purple-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <p className="text-3xl font-bold text-white mb-1">{stats.forks.toLocaleString()}</p>
            <p className="text-sm text-slate-400">Forks</p>
          </a>

          <div className="card-glow rounded-xl p-6 text-center">
            <Users className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
            <p className="text-3xl font-bold text-white mb-1">{stats.watchers.toLocaleString()}</p>
            <p className="text-sm text-slate-400">Watchers</p>
          </div>

          <a
            href="https://github.com/microsoft/AIOpsLab/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="card-glow rounded-xl p-6 text-center group hover:border-emerald-500/50"
          >
            <Github className="w-8 h-8 text-emerald-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <p className="text-3xl font-bold text-white mb-1">{stats.openIssues}</p>
            <p className="text-sm text-slate-400">Open Issues</p>
          </a>
        </div>

        {/* Latest commit */}
        {latestCommit && (
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <GitCommit className="w-6 h-6 text-blue-400" />
              Latest Commit
            </h3>
            <a
              href={latestCommit.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="card-glow rounded-xl p-6 block hover:border-blue-500/50 transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold mb-2 truncate">{latestCommit.message}</p>
                  <div className="flex items-center gap-4 text-sm text-slate-400">
                    <span className="flex items-center gap-1">
                      <span className="text-blue-400">{latestCommit.sha}</span>
                    </span>
                    <span>by {latestCommit.author}</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(latestCommit.date)}
                    </span>
                  </div>
                </div>
              </div>
            </a>
          </div>
        )}

        {/* Contributors */}
        {contributors.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Users className="w-6 h-6 text-cyan-400" />
              Top Contributors
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {contributors.slice(0, 12).map((contributor) => (
                <a
                  key={contributor.login}
                  href={contributor.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-glow rounded-lg p-4 text-center group hover:border-blue-500/50"
                >
                  <img
                    src={contributor.avatar_url}
                    alt={contributor.login}
                    className="w-16 h-16 rounded-full mx-auto mb-3 group-hover:scale-110 transition-transform"
                  />
                  <p className="text-white font-semibold text-sm truncate mb-1">{contributor.login}</p>
                  <p className="text-xs text-slate-400">{contributor.contributions} commits</p>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
