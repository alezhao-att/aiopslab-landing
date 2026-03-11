'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const components = [
  {
    name: 'Orchestrator',
    description: 'Central coordination system that manages the entire lifecycle of AIOps experiments, including environment setup, fault injection, and metric collection.',
    color: 'blue',
  },
  {
    name: 'Service',
    description: 'Microservice environments that simulate real-world cloud infrastructure. Supports various service architectures and deployment patterns.',
    color: 'purple',
  },
  {
    name: 'Observer',
    description: 'Monitoring and observability layer that collects metrics, logs, and traces. Provides real-time visibility into system behavior.',
    color: 'cyan',
  },
  {
    name: 'Generators',
    description: 'AI-powered workload and scenario generators. Creates diverse testing conditions including normal operations, anomalies, and failures.',
    color: 'pink',
  },
];

export function ArchitectureSection() {
  const [activeComponent, setActiveComponent] = useState(0);

  return (
    <section id="architecture" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900 opacity-50" />
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            System <span className="text-gradient">Architecture</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Four core components working in harmony to deliver comprehensive AIOps testing
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Interactive diagram */}
          <div className="relative h-96">
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Central hub */}
              <motion.div
                className="absolute w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              >
                <div className="w-20 h-20 rounded-full bg-slate-900 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">AIOpsLab</span>
                </div>
              </motion.div>

              {/* Orbiting components */}
              {components.map((comp, index) => {
                const angle = (index * 90) * (Math.PI / 180);
                const radius = 140;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <motion.button
                    key={comp.name}
                    className={`absolute w-32 h-20 rounded-lg border-2 ${
                      activeComponent === index 
                        ? 'border-blue-500 bg-blue-500/20' 
                        : 'border-slate-700 bg-slate-800/50'
                    } flex items-center justify-center transition-all duration-300`}
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                    }}
                    onClick={() => setActiveComponent(index)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-white font-semibold text-sm">{comp.name}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Component details */}
          <div className="space-y-6">
            {components.map((comp, index) => (
              <motion.div
                key={comp.name}
                className={`p-6 rounded-xl border transition-all duration-300 ${
                  activeComponent === index
                    ? 'border-blue-500 bg-blue-500/10'
                    : 'border-slate-700 bg-slate-800/30'
                }`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: activeComponent === index ? 1 : 0.5, x: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setActiveComponent(index)}
              >
                <h3 className="text-xl font-semibold text-white mb-2">{comp.name}</h3>
                <p className="text-slate-400">{comp.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
