// src/components/SimulationPanel/ControlGroup.tsx
import React from 'react';
import { motion } from 'framer-motion';

interface ControlGroupProps {
  onStart: () => void;
  onReset: () => void;
  state: import('../../types').SimulationState;
  isRunning: boolean;
}

const ControlGroup: React.FC<ControlGroupProps> = ({ onStart, onReset, state, isRunning }) => {
  const isTestLoading = state === 'LOADING';
  const isTestDestroyed = state === 'DESTROYED';
  const isTestIdle = state === 'IDLE'; // <-- Новое состояние для UI

  return (
    <div className="flex flex-wrap gap-4 mt-4">
      {/* Кнопка "Протестировать" доступна, когда состояние IDLE (включая после сброса при смене класса) */}
      {!isTestLoading && !isTestDestroyed && (
        <motion.button
          onClick={onStart}
          disabled={!isTestIdle} // Кнопка активна только в IDLE
          className={`px-6 py-2 rounded-md ${
            !isTestIdle ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'
          }`}
          whileHover={!isTestIdle ? {} : { scale: 1.05 }}
          whileTap={!isTestIdle ? {} : { scale: 0.95 }}
        >
          Протестировать прочность
        </motion.button>
      )}

      {isTestDestroyed && (
        <motion.button
          onClick={onReset}
          className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Сброс
        </motion.button>
      )}
    </div>
  );
};

export default ControlGroup;