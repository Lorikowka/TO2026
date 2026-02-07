import React from 'react';
import { motion } from 'framer-motion';

interface MetricsDisplayProps {
  currentLoad: number;
  strengthMPa: number;
  state: import('../../types').SimulationState;
}

const MetricsDisplay: React.FC<MetricsDisplayProps> = ({ currentLoad, strengthMPa, state }) => {
  const displayValue = state === 'DESTROYED' ? strengthMPa : currentLoad;
  const unitColor = state === 'DESTROYED' ? 'text-red-500' : 'text-gray-700';

  return (
    <div className="text-center mb-4">
      <motion.div
        className="text-5xl font-bold"
        key={displayValue} // Key change triggers animation
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 0.1 }}
      >
        {displayValue.toFixed(2)}
      </motion.div>
      <span className={`text-xl ${unitColor}`}>МПа</span>
    </div>
  );
};

export default MetricsDisplay;