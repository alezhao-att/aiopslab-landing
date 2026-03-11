'use client';

import { motion } from 'framer-motion';

export function HeroAnimation() {
  const components = [
    { name: 'Orchestrator', color: 'blue', x: 0, y: 0 },
    { name: 'Service', color: 'purple', x: 120, y: -60 },
    { name: 'Observer', color: 'cyan', x: 120, y: 60 },
    { name: 'Generators', color: 'pink', x: -120, y: 0 },
  ];

  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    purple: 'from-purple-500 to-purple-600',
    cyan: 'from-cyan-500 to-cyan-600',
    pink: 'from-pink-500 to-pink-600',
  };

  const lineVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      transition: { duration: 1, ease: 'easeInOut' }
    },
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto h-64">
      <svg className="absolute inset-0 w-full h-full" viewBox="-200 -100 400 200">
        {/* Connection lines */}
        <motion.line
          x1="0" y1="0" x2="120" y2="-60"
          stroke="rgba(59, 130, 246, 0.3)"
          strokeWidth="2"
          variants={lineVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        />
        <motion.line
          x1="0" y1="0" x2="120" y2="60"
          stroke="rgba(34, 211, 238, 0.3)"
          strokeWidth="2"
          variants={lineVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
        />
        <motion.line
          x1="0" y1="0" x2="-120" y2="0"
          stroke="rgba(236, 72, 153, 0.3)"
          strokeWidth="2"
          variants={lineVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
        />
      </svg>

      {/* Components */}
      {components.map((comp, index) => (
        <motion.div
          key={comp.name}
          className="absolute"
          style={{
            left: '50%',
            top: '50%',
            transform: `translate(calc(-50% + ${comp.x}px), calc(-50% + ${comp.y}px))`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.15, duration: 0.5 }}
        >
          <motion.div
            className={`px-4 py-2 rounded-lg bg-gradient-to-r ${colorClasses[comp.color as keyof typeof colorClasses]} shadow-lg`}
            animate={{ 
              boxShadow: [
                '0 0 20px rgba(59, 130, 246, 0.3)',
                '0 0 40px rgba(59, 130, 246, 0.5)',
                '0 0 20px rgba(59, 130, 246, 0.3)',
              ]
            }}
            transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
          >
            <span className="text-white font-semibold text-sm">{comp.name}</span>
          </motion.div>
        </motion.div>
      ))}

      {/* Central hub */}
      <motion.div
        className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <motion.div
          className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
      </motion.div>
    </div>
  );
}
