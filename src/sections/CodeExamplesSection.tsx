'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CodeBlock } from '@/components/CodeBlock';

const examples = [
  {
    title: 'Agent Onboarding',
    description: 'Create and register your custom AI agent with the orchestrator',
    code: `from aiopslab.orchestrator import Orchestrator

class MyAgent:
    async def get_action(self, state: str) -> str:
        """Process current state and return action"""
        # Your agent logic here
        return "execute_command"

# Register with AIOpsLab
agent = MyAgent()
orch = Orchestrator()
orch.register_agent(agent)

# Initialize a problem
problem_desc, instructs, apis = \\
    orch.init_problem("k8s_target_port-misconfig-mitigation-1")`,
    language: 'python',
  },
  {
    title: 'Fault Injection',
    description: 'Inject realistic faults into your microservice environment',
    code: `from aiopslab.generators.fault.inject_virtual import *

# Initialize fault injector
injector = VirtualizationFaultInjector(testbed="hotel-res")

# Inject a misconfiguration fault
injector.inject_fault(
    microservices=["frontend", "reservation"],
    fault_type="misconfig"
)

# Monitor and validate fault injection
injector.verify_fault_status()`,
    language: 'python',
  },
  {
    title: 'Workload Generation',
    description: 'Generate realistic traffic patterns for testing',
    code: `from aiopslab.generator.workload.wrk import Wrk

# Create workload generator
workload = Wrk(
    rate=100,      # requests per second
    duration=300,  # duration in seconds
)

# Start workload generation
workload.start_workload(
    payload='{"user_id": 123, "action": "book"}',
    url="http://hotel-reservation:5000/api/book"
)`,
    language: 'python',
  },
];

export function CodeExamplesSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="code-examples" className="py-24 relative bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            Code Examples
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Clean, intuitive APIs for building and evaluating AIOps agents
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {examples.map((example, index) => (
            <button
              key={example.title}
              onClick={() => setActiveTab(index)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === index
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {example.title}
            </button>
          ))}
        </div>

        {/* Code Display */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <div className="mb-4">
            <h3 className="text-xl font-semibold text-white mb-2">
              {examples[activeTab].title}
            </h3>
            <p className="text-slate-400">{examples[activeTab].description}</p>
          </div>
          <CodeBlock
            code={examples[activeTab].code}
            language={examples[activeTab].language}
            filename="example.py"
          />
        </motion.div>
      </div>
    </section>
  );
}
