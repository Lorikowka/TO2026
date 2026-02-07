// src/components/CatalogSection/ConcreteCard.tsx
import React from 'react';
import Badge from '../ui/Badge';
import { motion } from 'framer-motion';
import { ConcreteClass } from '../../types';

interface ConcreteCardProps {
  concrete: ConcreteClass;
  isSelected: boolean;
  onClick: () => void;
  isDetailPanelOpen: boolean; // Новое свойство
}

const ConcreteCard: React.FC<ConcreteCardProps> = ({ concrete, isSelected, onClick, isDetailPanelOpen }) => {
  const cardStyle = isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:bg-gray-50';
  return (
    <motion.div
      layout // Позволяет плавно менять размеры
      onClick={onClick}
      className={`p-4 border border-gray-200 rounded-lg cursor-pointer transition-all duration-200 ${cardStyle}`}
      initial={false} // Не анимировать начальное состояние
      animate={{
        y: isDetailPanelOpen && isSelected ? -30 : 0, // Поднять карту, если открыта панель и она выбрана
      }}
    >
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-bold">{concrete.label}</h3>
        <Badge variant="secondary">{concrete.strengthMPa} МПа</Badge>
      </div>
      <p className="mt-2 text-gray-600">{concrete.description}</p>
    </motion.div>
  );
};

export default ConcreteCard;