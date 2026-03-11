'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Terminal, Package, Play } from 'lucide-react';
import { CodeBlock } from '@/components/CodeBlock';

const steps = [
  {
    icon: Terminal,
    title: 'Prerequisites',
    description: 'Ensure you have the required tools installed',
    items: ['Python >= 3.11', 'Helm for Kubernetes', 'Poetry (recommended) or pip'],
    code: `# Install Python 3.11
sudo apt update
sudo apt install python3.11 python3.11-venv python3.11-dev -y

# Install Poetry
curl -sSL https://install.python-poetry.org | python3.11
export PATH="$HOME/.local/bin:$PATH"`,
  },
  {
    icon: Package,
    title: 'Installation',
    description: 'Clone and set up the AIOpsLab framework',
    items: ['Clone the repository', 'Install dependencies', 'Configure your environment'],
    code: `# Clone with submodules
git clone --recurse-submodules https://github.com/microsoft/AIOpsLab
cd AIOpsLab

# Install with Poetry
poetry env use python3.11
poetry install
eval $(poetry env activate)`,
  },
  {
    icon: Play,
    title: 'Run Example',
    description: 'Start your first AIOps problem',
    items: ['Create a kind cluster', 'Update configuration', 'Run a baseline agent'],
    code: `# Create local cluster
kind create cluster --config kind/kind-config-x86.yaml

# Configure
cd aiopslab && cp config.yml.example config.yml

# Run GPT-4 baseline agent
echo "OPENAI_API_KEY=your_key" > .env
python3 clients/gpt.py`,
  },
];

export function QuickStartSection() {
  return (
    <section id="quick-start" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            Quick Start
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Get up and running with AIOpsLab in three simple steps
          </p>
        </motion.div>

        <div className="space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="grid md:grid-cols-2 gap-8 items-center"
              >
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-500/20 text-primary-400 font-bold">
                      {index + 1}
                    </div>
                    <Icon className="w-6 h-6 text-primary-400" />
                    <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                  </div>
                  <p className="text-slate-400 mb-4">{step.description}</p>
                  <ul className="space-y-2">
                    {step.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-slate-300">
                        <CheckCircle2 className="w-5 h-5 text-accent-emerald" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                  <CodeBlock
                    code={step.code}
                    language="bash"
                    filename="terminal"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
