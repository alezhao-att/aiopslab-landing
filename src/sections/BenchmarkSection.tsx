'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Clock, Target, TrendingUp } from 'lucide-react';

const problemTypes = [
  { task: 'Detection', count: 8, description: 'Identify anomalies and failures', icon: AlertTriangle },
  { task: 'Localization', count: 12, description: 'Pinpoint root cause components', icon: Target },
  { task: 'Analysis', count: 6, description: 'Understand failure propagation', icon: TrendingUp },
  { task: 'Mitigation', count: 10, description: 'Apply corrective actions', icon: CheckCircle2 },
];

const benchmarks = [
  { metric: 'Success Rate', value: '85%', description: 'Agent task completion rate' },
  { metric: 'MTTR', value: '< 5min', description: 'Mean time to resolution' },
  { metric: 'Accuracy', value: '92%', description: 'Root cause identification' },
  { metric: 'Scenarios', value: '36+', description: 'Pre-built benchmark problems' },
];

export function BenchmarkSection() {
  return (
    <section id="benchmark" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            Benchmark Suite
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Comprehensive evaluation across multiple AIOps tasks and real-world scenarios
          </p>
        </motion.div>

        {/* Task Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {problemTypes.map((type, index) => {
            const Icon = type.icon;
            return (
              <motion.div
                key={type.task}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-xl bg-slate-800/50 border border-slate-700 card-hover"
              >
                <Icon className="w-8 h-8 text-primary-400 mb-4" />
                <h3 className="text-lg font-semibold text-white mb-1">{type.task}</h3>
                <p className="text-3xl font-bold text-primary-400 mb-2">{type.count}</p>
                <p className="text-sm text-slate-400">{type.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Metrics Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700"
        >
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-6 h-6 text-accent-cyan" />
            <h3 className="text-xl font-semibold text-white">Performance Metrics</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {benchmarks.map((benchmark) => (
              <div key={benchmark.metric} className="text-center">
                <div className="text-3xl font-bold text-white mb-1">{benchmark.value}</div>
                <div className="text-sm font-medium text-primary-400 mb-1">{benchmark.metric}</div>
                <div className="text-xs text-slate-500">{benchmark.description}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/microsoft/AIOpsLab/blob/main/aiopslab/orchestrator/problems/registry.py"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors"
          >
            View all benchmark problems
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
