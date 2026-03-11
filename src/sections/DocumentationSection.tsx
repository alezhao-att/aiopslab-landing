'use client';

import { motion } from 'framer-motion';
import { BookOpen, FileCode, Github, ExternalLink, FileText } from 'lucide-react';

const resources = [
  {
    title: 'Wiki',
    description: 'Comprehensive guides and tutorials for using AIOpsLab',
    icon: BookOpen,
    href: 'https://github.com/microsoft/AIOpsLab/wiki',
    color: 'text-primary-400 bg-primary-500/10',
  },
  {
    title: 'API Reference',
    description: 'Detailed API documentation for all modules and classes',
    icon: FileCode,
    href: 'https://github.com/microsoft/AIOpsLab#api-reference',
    color: 'text-accent-purple bg-accent-purple/10',
  },
  {
    title: 'GitHub Repository',
    description: 'Source code, issues, and contribution guidelines',
    icon: Github,
    href: 'https://github.com/microsoft/AIOpsLab',
    color: 'text-accent-cyan bg-accent-cyan/10',
  },
  {
    title: 'Research Paper',
    description: 'AIOpsLab: A Holistic Framework to Evaluate AI Agents',
    icon: FileText,
    href: 'https://openreview.net/forum?id=3EXBLwGxtq',
    color: 'text-accent-emerald bg-accent-emerald/10',
  },
];

export function DocumentationSection() {
  return (
    <section id="documentation" className="py-24 relative bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            Documentation
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Everything you need to get started and contribute to AIOpsLab
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <motion.a
                key={resource.title}
                href={resource.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 rounded-xl bg-slate-800/50 border border-slate-700 card-hover"
              >
                <div className={`inline-flex p-3 rounded-lg mb-4 ${resource.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                  {resource.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-slate-400 text-sm">{resource.description}</p>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
