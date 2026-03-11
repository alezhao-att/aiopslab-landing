'use client';

import { motion } from 'framer-motion';
import { Rocket, Bug, Sparkles, Download, BarChart3 } from 'lucide-react';
import { FeatureCard } from '@/components/FeatureCard';

const features = [
  {
    icon: Rocket,
    title: 'Deploy',
    description: 'Provision and deploy complex microservice environments on Kubernetes with a single command. Support for kind, cloud providers, and custom clusters.',
    color: 'bg-primary-500/20',
  },
  {
    icon: Bug,
    title: 'Inject',
    description: 'Introduce realistic faults and misconfigurations across application, container, and infrastructure layers to test agent resilience.',
    color: 'bg-accent-purple/20',
  },
  {
    icon: Sparkles,
    title: 'Generate',
    description: 'Create realistic workloads using built-in generators or custom patterns. Simulate production traffic patterns and scale scenarios.',
    color: 'bg-accent-cyan/20',
  },
  {
    icon: Download,
    title: 'Export',
    description: 'Collect and export telemetry data including logs, metrics, and traces. Integrate with observability stacks like Prometheus and Filebeat.',
    color: 'bg-accent-emerald/20',
  },
  {
    icon: BarChart3,
    title: 'Evaluate',
    description: 'Benchmark agent performance with standardized metrics. Compare solutions across detection, localization, analysis, and mitigation tasks.',
    color: 'bg-orange-500/20',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            Five Core Capabilities
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Everything you need to build, test, and benchmark autonomous cloud operations agents
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.slice(0, 3).map((feature, index) => (
            <FeatureCard
              key={feature.title}
              {...feature}
              delay={index * 0.1}
            />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
          {features.slice(3).map((feature, index) => (
            <FeatureCard
              key={feature.title}
              {...feature}
              delay={(index + 3) * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
