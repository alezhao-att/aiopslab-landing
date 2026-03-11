'use client';

import { motion } from 'framer-motion';
import { Settings, Server, Eye, Cpu, ArrowRight } from 'lucide-react';

const components = [
  {
    name: 'Orchestrator',
    icon: Settings,
    description: 'Central coordination engine managing agent-environment interactions',
    color: 'border-primary-500 bg-primary-500/10',
  },
  {
    name: 'Service',
    icon: Server,
    description: 'Microservice applications deployed on Kubernetes clusters',
    color: 'border-accent-purple bg-accent-purple/10',
  },
  {
    name: 'Observer',
    icon: Eye,
    description: 'Telemetry collection via Prometheus, Filebeat, and Logstash',
    color: 'border-accent-cyan bg-accent-cyan/10',
  },
  {
    name: 'Generators',
    icon: Cpu,
    description: 'Fault injection and workload generation modules',
    color: 'border-accent-emerald bg-accent-emerald/10',
  },
];

export function ArchitectureSection() {
  return (
    <section id="architecture" className="py-24 relative bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            Modular Architecture
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Four integrated components working together to enable autonomous cloud operations
          </p>
        </motion.div>

        {/* Architecture Diagram */}
        <div className="relative max-w-5xl mx-auto">
          {/* Central Orchestrator */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mb-12"
          >
            <div className="relative p-6 rounded-2xl border-2 border-primary-500 bg-slate-800 shadow-lg shadow-primary-500/20">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-primary-500/20">
                  <Settings className="w-8 h-8 text-primary-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Orchestrator</h3>
                  <p className="text-slate-400 text-sm">Central coordination hub</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Connected Components Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {components.slice(1).map((component, index) => {
              const Icon = component.icon;
              return (
                <motion.div
                  key={component.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className={`relative p-6 rounded-xl border-2 ${component.color} backdrop-blur-sm`}
                >
                  {/* Connection line to orchestrator */}
                  <div className="absolute -top-6 left-1/2 w-0.5 h-6 bg-gradient-to-t from-slate-700 to-transparent" />
                  
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-slate-800">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">
                        {component.name}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {component.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Flow Arrows */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex justify-center items-center gap-8 mt-12 text-slate-500"
          >
            <div className="flex items-center gap-2">
              <span className="text-sm">Deploy</span>
              <ArrowRight className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm">Inject</span>
              <ArrowRight className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm">Observe</span>
              <ArrowRight className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm">Evaluate</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
