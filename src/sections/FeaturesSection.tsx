import { Rocket, Zap, Sparkles, Download, Code } from 'lucide-react';

const features = [
  {
    icon: Rocket,
    title: 'Deploy',
    description: 'Deploy complex microservice environments with realistic cloud infrastructure configurations and fault injection capabilities.',
    color: 'blue',
  },
  {
    icon: Zap,
    title: 'Inject',
    description: 'Inject realistic faults and anomalies to test agent resilience. Supports various fault types including resource exhaustion and network issues.',
    color: 'purple',
  },
  {
    icon: Sparkles,
    title: 'Generate',
    description: 'Generate synthetic workloads and scenarios using AI-driven generators. Create diverse testing conditions automatically.',
    color: 'cyan',
  },
  {
    icon: Download,
    title: 'Export',
    description: 'Export comprehensive metrics and logs for analysis. Supports multiple formats and integrates with popular observability tools.',
    color: 'pink',
  },
  {
    icon: Code,
    title: 'Interface',
    description: 'Standardized interfaces for agent integration. Easy-to-use APIs that work with any programming language or framework.',
    color: 'emerald',
  },
];

const colorMap = {
  blue: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    icon: 'text-blue-400',
    hover: 'hover:border-blue-500',
  },
  purple: {
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    icon: 'text-purple-400',
    hover: 'hover:border-purple-500',
  },
  cyan: {
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/30',
    icon: 'text-cyan-400',
    hover: 'hover:border-cyan-500',
  },
  pink: {
    bg: 'bg-pink-500/10',
    border: 'border-pink-500/30',
    icon: 'text-pink-400',
    hover: 'hover:border-pink-500',
  },
  emerald: {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    icon: 'text-emerald-400',
    hover: 'hover:border-emerald-500',
  },
};

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Core <span className="text-gradient">Capabilities</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Five powerful modules that work together to create a comprehensive AIOps testing environment
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const colors = colorMap[feature.color as keyof typeof colorMap];
            const Icon = feature.icon;
            
            return (
              <div
                key={feature.title}
                className={`card-glow rounded-xl p-6 ${colors.hover}`}
              >
                <div className={`w-12 h-12 rounded-lg ${colors.bg} ${colors.border} border flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${colors.icon}`} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
