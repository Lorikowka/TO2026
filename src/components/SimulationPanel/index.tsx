// src/components/SimulationPanel/index.tsx
import React from 'react';
import { useSimulation } from '../../hooks/useSimulation';
import Visualizer from './Visualizer';
import MetricsDisplay from './MetricsDisplay';
import ControlGroup from './ControlGroup';
import ComparisonModule from './ComparisonModule';
import ProgressBar from '../ui/ProgressBar';
import { ConcreteClass } from '../../types';
import { motion } from 'framer-motion';

interface SimulationPanelProps {
  selectedClass: ConcreteClass | null;
}

const SimulationPanel: React.FC<SimulationPanelProps> = ({ selectedClass }) => {
  const handleSimComplete = () => {
    console.log("Simulation finished!");
  };

  const { currentLoad, progress, state, startTest, reset, isRunning } = useSimulation({
    targetStrength: selectedClass?.strengthMPa || 0, // <-- Это значение меняется при смене класса
    onComplete: handleSimComplete
  });

  if (!selectedClass) {
    return (
      <div className="p-6 bg-gray-100 rounded-lg border border-dashed border-gray-300 flex items-center justify-center h-full">
        <p className="text-gray-500">Выберите класс бетона из каталога</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Симуляция испытания: {selectedClass.label}</h2>

      <MetricsDisplay currentLoad={currentLoad} strengthMPa={selectedClass.strengthMPa} state={state} />

      <div className="mb-4">
        <span className="text-sm text-gray-500">Прогресс: {progress.toFixed(1)}%</span>
        <ProgressBar value={progress} />
      </div>

      <Visualizer currentState={state} currentLoad={currentLoad} strengthMPa={selectedClass.strengthMPa} />

      {/* Сообщение о разрушении */}
      {state === 'DESTROYED' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-red-100 text-red-700 rounded-md text-center font-semibold"
        >
          Прочность {selectedClass.label} составляет {selectedClass.strengthMPa} МПа
        </motion.div>
      )}

      <ControlGroup
        onStart={startTest}
        onReset={reset}
        state={state}
        isRunning={isRunning}
      />

      <ComparisonModule state={state} strengthMPa={selectedClass.strengthMPa} className={selectedClass.label} />
    </div>
  );
};

export default SimulationPanel;