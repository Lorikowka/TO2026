import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number; // From 0 to 100
}

const ProgressBar: React.FC<ProgressBarProps> = ({ value }) => {
  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5">
      <motion.div
        className="bg-blue-600 h-2.5 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.1 }} // Smooth update, not tied to main sim duration
      />
    </div>
  );
};

export default ProgressBar;