// src/components/CatalogSection/DetailPanel.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { ConcreteClass } from '../../types';

interface DetailPanelProps {
  concrete: ConcreteClass;
}

const DetailPanel: React.FC<DetailPanelProps> = ({ concrete }) => {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden"
    >
      <div className="p-6 bg-white rounded-lg shadow-md border border-gray-200">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{concrete.label}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p><strong>Прочность:</strong> <span className="text-blue-600">{concrete.strengthMPa} МПа</span></p>
            <p><strong>ID:</strong> {concrete.classID}</p>
          </div>
          <div>
            <p><strong>Описание:</strong> {concrete.description}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DetailPanel;