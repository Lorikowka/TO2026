import React from 'react';
import { motion } from 'framer-motion';

interface VisualizerProps {
  currentState: import('../../types').SimulationState;
  currentLoad: number;
  strengthMPa: number;
}

// Mock image paths - Replace with actual image assets
const cubeImages = {
  normal: '/path/to/cube_normal.png', // Placeholder
  cracked: '/path/to/cube_cracked.png',
  destroyed: '/path/to/cube_destroyed.png',
};

const Visualizer: React.FC<VisualizerProps> = ({ currentState, currentLoad, strengthMPa }) => {
  // Determine image and overlay based on state
  let currentImage = cubeImages.normal;
  let overlayContent = null;

  if (currentState === 'LOADING') {
    if (currentLoad >= strengthMPa * 0.6 && currentLoad < strengthMPa) {
      currentImage = cubeImages.cracked;
      overlayContent = (
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-400/30 to-red-600/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 0.5 }}
        />
      );
    } else if (currentLoad >= strengthMPa) {
      currentImage = cubeImages.destroyed;
      overlayContent = (
        <motion.div
          className="absolute inset-0 bg-black/70 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-white text-2xl font-bold">РАЗРУШЕНО</span>
        </motion.div>
      );
    }
  }

  if (currentState === 'DESTROYED') {
      currentImage = cubeImages.destroyed;
       overlayContent = (
        <motion.div
          className="absolute inset-0 bg-black/70 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-white text-2xl font-bold">РАЗРУШЕНО</span>
        </motion.div>
      );
  }


  return (
    <div className="relative w-64 h-64 mx-auto">
      <img src={currentImage} alt="Concrete Cube Visualization" className="w-full h-full object-contain" />
      {overlayContent}
    </div>
  );
};

export default Visualizer;