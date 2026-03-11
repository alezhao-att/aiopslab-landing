import { Octokit } from '@octokit/rest';

const octokit = new Octokit({
  // GitHub API has rate limit: 60 requests/hour without token
  // With token: 5000 requests/hour
  auth: process.env.GITHUB_TOKEN,
});

const OWNER = 'microsoft';
const REPO = 'AIOpsLab';

export interface GitHubStats {
  stars: number;
  forks: number;
  watchers: number;
  openIssues: number;
  lastUpdate: string;
}

export interface Contributor {
  login: string;
  avatar_url: string;
  html_url: string;
  contributions: number;
}

export interface CommitInfo {
  sha: string;
  message: string;
  author: string;
  date: string;
  html_url: string;
}

// Fetch repository stats
export async function getRepoStats(): Promise<GitHubStats> {
  try {
    const { data } = await octokit.repos.get({
      owner: OWNER,
      repo: REPO,
    });

    return {
      stars: data.stargazers_count,
      forks: data.forks_count,
      watchers: data.watchers_count,
      openIssues: data.open_issues_count,
      lastUpdate: data.updated_at,
    };
  } catch (error) {
    console.error('Failed to fetch repo stats:', error);
    // Return default values if API fails
    return {
      stars: 800,
      forks: 120,
      watchers: 50,
      openIssues: 30,
      lastUpdate: new Date().toISOString(),
    };
  }
}

// Fetch top contributors
export async function getContributors(limit: number = 10): Promise<Contributor[]> {
  try {
    const { data } = await octokit.repos.listContributors({
      owner: OWNER,
      repo: REPO,
      per_page: limit,
    });

    return data.map((contributor) => ({
      login: contributor.login || 'anonymous',
      avatar_url: contributor.avatar_url || '',
      html_url: contributor.html_url || '',
      contributions: contributor.contributions,
    }));
  } catch (error) {
    console.error('Failed to fetch contributors:', error);
    return [];
  }
}

// Fetch latest commit
export async function getLatestCommit(): Promise<CommitInfo | null> {
  try {
    const { data } = await octokit.repos.listCommits({
      owner: OWNER,
      repo: REPO,
      per_page: 1,
    });

    if (data.length === 0) return null;

    const commit = data[0];
    return {
      sha: commit.sha.substring(0, 7),
      message: commit.commit.message.split('\n')[0], // First line only
      author: commit.commit.author?.name || 'Unknown',
      date: commit.commit.author?.date || new Date().toISOString(),
      html_url: commit.html_url,
    };
  } catch (error) {
    console.error('Failed to fetch latest commit:', error);
    return null;
  }
}

// Revalidate every hour (for ISR)
export const revalidate = 3600; // 1 hour in seconds
