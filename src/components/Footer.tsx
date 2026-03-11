'use client';

import { Github, Twitter, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-bold text-white">
              AIOps<span className="text-primary-400">Lab</span>
            </div>
            <span className="text-slate-500">|</span>
            <span className="text-slate-400 text-sm">
              © 2025 Microsoft Corporation
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/microsoft/AIOpsLab"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="mailto:opencode@microsoft.com"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <div className="text-sm text-slate-500">
            Licensed under{' '}
            <a
              href="https://opensource.org/licenses/MIT"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-primary-400 transition-colors"
            >
              MIT License
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
