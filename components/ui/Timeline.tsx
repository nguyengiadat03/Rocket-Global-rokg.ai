
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import type { TimelineStep } from '../../types';

interface TimelineProps {
  steps: TimelineStep[];
}

const Timeline: React.FC<TimelineProps> = ({ steps }) => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      className="relative"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <div className="absolute left-6 md:left-1/2 top-6 bottom-6 w-0.5 bg-gray-700/50 -translate-x-1/2" />

      {steps.map((step, index) => (
        <motion.div
          key={index}
          className="relative pl-12 md:pl-0 md:flex items-center mb-12 last:mb-0"
          variants={itemVariants}
        >
          {/* Left Column (Desktop Even) */}
          <div className="md:w-1/2 md:pr-8 md:text-right">
            {index % 2 === 0 ? (
              <div className="hidden md:block p-6 bg-gray-900/50 border border-gray-800 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-white">{step.title}</h3>
                <p className="text-gray-400 mt-2">{step.description}</p>
              </div>
            ) : <div className="hidden md:block">&nbsp;</div>}
          </div>

          {/* Center Dot */}
          <div className="absolute left-6 top-6 -translate-y-1/2 -translate-x-1/2 md:relative md:left-auto md:top-auto md:translate-x-0 md:translate-y-0 w-12 h-12 rounded-full bg-tech-green flex items-center justify-center text-white ring-8 ring-brand-dark">
            <CheckCircle />
          </div>

          {/* Right Column (Desktop Odd and ALL for Mobile) */}
          <div className="md:w-1/2 md:pl-8">
            {/* Mobile view */}
            <div className="md:hidden mt-4 p-6 bg-gray-900/50 border border-gray-800 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-white">{step.title}</h3>
                <p className="text-gray-400 mt-2">{step.description}</p>
            </div>
            {/* Desktop view for odd items */}
            {index % 2 !== 0 ? (
                <div className="hidden md:block p-6 bg-gray-900/50 border border-gray-800 rounded-xl shadow-lg">
                  <h3 className="text-xl font-bold text-white">{step.title}</h3>
                  <p className="text-gray-400 mt-2">{step.description}</p>
                </div>
             ) : (
                <div className="hidden md:block">&nbsp;</div>
             )}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default Timeline;