import { Terminal, Settings, Play, Package } from 'lucide-react';
import { CodeBlock } from '@/components/CodeBlock';

const steps = [
  {
    icon: Package,
    title: 'Prerequisites',
    description: 'Ensure you have Python 3.8+ and Docker installed on your system.',
    code: '# Check Python version\npython --version\n\n# Check Docker version\ndocker --version',
    language: 'bash',
  },
  {
    icon: Terminal,
    title: 'Installation',
    description: 'Clone the repository and install the required dependencies.',
    code: '# Clone the repository\ngit clone https://github.com/microsoft/AIOpsLab.git\ncd AIOpsLab\n\n# Install dependencies\npip install -r requirements.txt',
    language: 'bash',
  },
  {
    icon: Settings,
    title: 'Configuration',
    description: 'Configure your environment and API keys.',
    code: '# Create .env file\ncp .env.example .env\n\n# Edit .env with your API keys\n# OPENAI_API_KEY=your_key_here\n# AZURE_OPENAI_KEY=your_key_here',
    language: 'bash',
  },
  {
    icon: Play,
    title: 'Run',
    description: 'Start the orchestrator and begin your AIOps experiments.',
    code: '# Start the orchestrator\npython orchestrator.py --config config.yaml\n\n# Run your first experiment\npython run_experiment.py --scenario sample',
    language: 'bash',
  },
];

export function QuickStartSection() {
  return (
    <section id="quick-start" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Quick <span className="text-gradient">Start</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Get up and running with AIOpsLab in four simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            
            return (
              <div
                key={step.title}
                className="relative"
              >
                {/* Step number */}
                <div className="absolute -left-4 top-0 w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </div>

                <div className="ml-8 card-glow rounded-xl p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{step.title}</h3>
                      <p className="text-sm text-slate-400">{step.description}</p>
                    </div>
                  </div>

                  <CodeBlock code={step.code} language={step.language} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
